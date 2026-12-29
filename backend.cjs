'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { isUtf8 } = require('node:buffer');
const { spawn } = require('node:child_process');
const { randomUUID } = require('node:crypto');
const { inflateRawSync } = require('node:zlib');
const files = fs.promises;
const referenceDirs = ['参考书籍与设定', '参考文风'];
const collator = new Intl.Collator('zh-CN', { numeric: true });
const counts = new Map();
const defaults = {
  currentNovelId: '', currentChapterId: '', progressMap: {}, bookmarks: [],
  pinnedNovels: [], lastReadAtMap: {},
  prefs: {
    theme: 'dark', themePair: 'parchment', fontSize: 19, lineSpacing: 10, paragraphSpacing: 12, horizontalPadding: 22,
    firstLineIndent: false, paperTexture: false, pageTransition: 'curl', autoPageTurnEnabled: false, autoPageTurnInterval: 8,
    autoOpenLastRead: false, autoBindProjectOnImport: true, autoSplitTxtOnImport: true,
    shelfSort: 'lastRead', shelfDensity: 'standard', shelfShowMeta: true, tapZoneMode: 'classic',
    confirmDeleteSelection: false, swipeDownBookmark: true, crossDeviceSync: true
  },
  ttsConfig: {
    mode: 'system', rate: 1.0, volumeDb: 0, systemVoice: '', fishApiUrl: 'https://api.fish.audio',
    fishApiKey: '', fishModel: 's3-pro-free', fishReferenceId: '', fishPresets: [],
    customBaseUrl: '', customApiKey: '', customVoice: ''
  }
};
const coverNames = ['.cover.jpg', '.cover.jpeg', '.cover.png', '.cover.webp', 'cover.jpg', 'cover.jpeg', 'cover.png', 'cover.webp'];
const coverMimeByExt = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

function findCoverFile(dir) {
  for (const name of coverNames) {
    const file = path.join(dir, name);
    if (fs.existsSync(file)) return file;
  }
  return '';
}

function decodeTextBuffer(buf) {
  if (buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) return buf.toString('utf8', 3);
  if (buf[0] === 0xff && buf[1] === 0xfe) return buf.toString('utf16le', 2);
  if (buf[0] === 0xfe && buf[1] === 0xff) return new TextDecoder('utf-16be').decode(buf);
  if (isUtf8(buf)) return buf.toString('utf8');
  try { return new TextDecoder('gb18030').decode(buf); }
  catch { return buf.toString('utf8'); }
}

const readFileText = async file => decodeTextBuffer(await files.readFile(file));

// 宿主将整个 globalState 存在同一个文件，串行提交以免进度和标题互相覆盖。
let pendingWrite = Promise.resolve();
function writer(fn) {
  return (...args) => {
    const result = pendingWrite.then(() => fn(...args));
    pendingWrite = result.catch(() => {});
    return result;
  };
}

function defaultRootOf(ctx) {
  return path.resolve(process.env.NOVEL_STUDIO_ROOT || path.join(ctx.hostDataDir, 'novels'));
}

async function rootOf(ctx) {
  return path.resolve(await ctx.globalState.get('novelsRoot') || defaultRootOf(ctx));
}

function isSubdir(base, target) {
  const rel = path.relative(base, target);
  return rel !== '' && rel !== '..' && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel);
}

function inside(base, name) {
  const target = path.resolve(base, name);
  if (target === base || !target.startsWith(path.join(base, path.sep))) throw new Error('路径超出指定目录');
  return target;
}

function idOf(name) {
  if (typeof name !== 'string' || !name.trim() || /[\\/:\0]|[. ]$/.test(name)) throw new Error('无效的书名或章节 ID');
  return name;
}

function fileStem(text) {
  return idOf(text.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').replace(/[. ]+$/, ''));
}

// 只认书库的直接子目录，不跟随书名或正文目录的符号链接。
async function inspectBook(dir, id) {
  const entries = await files.readdir(dir, { withFileTypes: true });
  const dirs = new Set(entries.filter(e => e.isDirectory()).map(e => e.name));
  const sub = ['正文', 'chapters', 'Chapters'].find(name => dirs.has(name));
  if (!sub && !entries.some(e => e.isFile() && /\.txt$/i.test(e.name))) return null;
  return {
    id, dir, body: sub ? path.join(dir, sub) : dir,
    hasLoreDir: dirs.has(referenceDirs[0]), hasStyleDir: dirs.has(referenceDirs[1])
  };
}

async function bookOf(ctx, novelId) {
  const dir = inside(await rootOf(ctx), idOf(novelId));
  const book = (await files.lstat(dir)).isDirectory() && await inspectBook(dir, novelId);
  if (!book) throw new Error(`未找到小说：${novelId}`);
  book.titles = await ctx.globalState.get(`titles:${dir}`) || {};
  return book;
}

async function createBook(ctx, title, exclusive = false) {
  const id = fileStem(title);
  const root = await rootOf(ctx);
  const dir = inside(root, id);
  await files.mkdir(root, { recursive: true });
  try { await files.mkdir(dir); }
  catch (error) {
    if (error.code !== 'EEXIST') throw error;
    if (exclusive) throw new Error(`同名小说已存在，请更换书名：${id}`);
    return bookOf(ctx, id);
  }
  await Promise.all(['正文', ...referenceDirs].map(sub => files.mkdir(path.join(dir, sub))));
  return { id, dir, body: path.join(dir, '正文'), hasLoreDir: true, hasStyleDir: true };
}

function chapterKey(id) {
  const prefix = id.match(/^(\d{4,})_/);
  if (prefix) return [0, Number(prefix[1])];
  const match = id.match(/第\s*([0-9零〇一二两三四五六七八九十百千万]+)\s*[章节回卷集部篇]/);
  if (!match) {
    const digits = id.match(/\d+/);
    return digits ? [2, Number(digits[0])] : [3, 0];
  }
  return [1, chapterNumber(match[1])];
}

function chapterNumber(digits) {
  const units = { 十: 10, 百: 100, 千: 1000 };
  let total = 0, section = 0, num = 0;
  for (const ch of digits.replaceAll('两', '二').replaceAll('〇', '零')) {
    if (ch === '万') {
      total += (section + num || 1) * 10000;
      section = num = 0;
    } else if (units[ch]) {
      section += (num || 1) * units[ch];
      num = 0;
    } else {
      num = num * 10 + (/\d/.test(ch) ? Number(ch) : '零一二三四五六七八九'.indexOf(ch));
    }
  }
  return total + section + num;
}

function chapterInfo(book, fileName) {
  const id = fileName.slice(0, -4);
  const title = book.titles?.[fileName] || id.replace(/^\d+[_ .-]+(?=.)/, '');
  return { id, fileName, title };
}

async function directory(book) {
  const entries = await files.readdir(book.body, { withFileTypes: true });
  return entries.filter(e => e.isFile() && /\.txt$/i.test(e.name))
    .map(e => ({ name: e.name, key: chapterKey(e.name) }))
    .sort((a, b) => a.key[0] - b.key[0] || a.key[1] - b.key[1] || collator.compare(a.name, b.name))
    .map(e => chapterInfo(book, e.name));
}

function chapterAt(rows, id) {
  const row = rows.find(item => item.id === id);
  if (!row) throw new Error(`未找到章节：${id}`);
  return row;
}

const wordCount = text => text.replace(/\s/g, '').length;
const readText = (book, chapter) => readFileText(inside(book.body, chapter.fileName));

async function stats(book, chapter, refresh) {
  const file = inside(book.body, chapter.fileName);
  const { mtimeMs, size } = await files.stat(file);
  const cached = counts.get(file);
  if (!refresh && cached?.updatedAt === mtimeMs && cached.size === size) return cached;
  const info = { updatedAt: mtimeMs, size, wordCount: wordCount(await readFileText(file)) };
  counts.set(file, info);
  return info;
}

async function catalog(book, refresh) {
  const rows = await directory(book);
  for (let i = 0; i < rows.length; i += 16) {
    await Promise.all(rows.slice(i, i + 16).map(async (row, j) => {
      const { wordCount, updatedAt } = await stats(book, row, refresh);
      Object.assign(row, { order: i + j + 1, wordCount, updatedAt });
    }));
  }
  return rows;
}

async function summary(book, state = null) {
  const rows = await catalog(book);
  const progress = state?.progressMap?.[book.id];
  const pinnedList = Array.isArray(state?.pinnedNovels) ? state.pinnedNovels : [];
  const pinIdx = pinnedList.indexOf(book.id);
  const lastReadAt = Number(state?.lastReadAtMap?.[book.id] || progress?.updatedAt || 0);
  const readIdx = progress?.chapterId ? rows.findIndex(r => r.id === progress.chapterId) : -1;
  const novel = {
    id: book.id, title: book.id, dir: book.dir, chapterCount: rows.length, wordCount: 0,
    hasLoreDir: book.hasLoreDir, hasStyleDir: book.hasStyleDir,
    hasCover: Boolean(findCoverFile(book.dir)),
    pinned: pinIdx >= 0, pinOrder: pinIdx,
    lastReadAt,
    readChapterId: progress?.chapterId || '',
    readChapterOrder: readIdx >= 0 ? readIdx + 1 : 0,
    updatedAt: (await files.stat(book.body)).mtimeMs
  };
  for (const row of rows) {
    novel.wordCount += row.wordCount;
    novel.updatedAt = Math.max(novel.updatedAt, row.updatedAt);
  }
  return novel;
}

async function listNovels(ctx) {
  const novelsRoot = await rootOf(ctx);
  await files.mkdir(novelsRoot, { recursive: true });
  const state = await readingState(ctx);
  const novels = [];
  for (const entry of await files.readdir(novelsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const book = await inspectBook(path.join(novelsRoot, entry.name), entry.name);
    if (book) novels.push(await summary(book, state));
  }
  novels.sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    if (a.pinned) return a.pinOrder - b.pinOrder;
    if (state.prefs?.shelfSort === 'title') return collator.compare(a.id, b.id);
    if (state.prefs?.shelfSort === 'updatedAt') return b.updatedAt - a.updatedAt || collator.compare(a.id, b.id);
    return b.lastReadAt - a.lastReadAt || b.updatedAt - a.updatedAt || collator.compare(a.id, b.id);
  });
  return { novelsRoot, novels };
}

function mergeState(state, partial) {
  const merged = { ...state };
  for (const [key, value] of Object.entries(partial || {})) {
    if (key === '__proto__') continue;
    merged[key] = value && typeof value === 'object' && !Array.isArray(value)
      ? mergeState(merged[key], value) : value;
  }
  return merged;
}

async function readingState(ctx) {
  const saved = await ctx.globalState.get('readingState') || {};
  return mergeState(mergeState(defaults, saved), livePatch);
}

let active;
function stopWatching() {
  if (!active) return;
  clearTimeout(active.timer);
  active.watcher.close();
  active = null;
}

function notify(ctx, book, chapter) {
  const { id, fileName, title } = chapter;
  (globalCtx || ctx).emitToPanel('chapterUpdated', { novelId: book.id, chapterId: id, fileName, title });
}

function watchBook(ctx, book) {
  if (active?.book.body === book.body) {
    active.book = book;
    active.ctx = ctx;
    return;
  }
  stopWatching();
  const watch = { book, ctx, changed: new Set() };
  watch.watcher = fs.watch(book.body, { persistent: false }, (_, fileName) => {
    if (!fileName || !/\.txt$/i.test(fileName)) return;
    watch.changed.add(fileName);
    clearTimeout(watch.timer);
    watch.timer = setTimeout(() => {
      for (const name of watch.changed) {
        counts.delete(path.join(book.body, name));
        notify(watch.ctx, watch.book, chapterInfo(watch.book, name));
      }
      watch.changed.clear();
    }, 150);
  });
  watch.watcher.on('error', () => { if (active === watch) stopWatching(); });
  active = watch;
}

async function deleteNovel(ctx, { novelId }) {
  const book = await bookOf(ctx, novelId);
  if (active?.book.dir === book.dir) stopWatching();
  await files.rm(book.dir, { recursive: true, force: true });
  if (liveState?.novelId === novelId) liveState = null;
  if (livePatch.progressMap) delete livePatch.progressMap[novelId];
  if (livePatch.currentNovelId === novelId) livePatch.currentNovelId = livePatch.currentChapterId = '';
  for (const file of counts.keys()) if (path.dirname(file) === book.body) counts.delete(file);
  if (Object.keys(book.titles).length) await ctx.globalState.set(`titles:${book.dir}`, {});
  const state = await readingState(ctx);
  if (state.currentNovelId === novelId) state.currentNovelId = state.currentChapterId = '';
  delete state.progressMap[novelId];
  if (state.lastReadAtMap) delete state.lastReadAtMap[novelId];
  state.pinnedNovels = (state.pinnedNovels || []).filter(id => id !== novelId);
  state.bookmarks = state.bookmarks.filter(mark => mark.novelId !== novelId);
  await ctx.globalState.set('readingState', state);
  return { deletedId: novelId };
}

async function batchDeleteNovels(ctx, { novelIds }) {
  if (!Array.isArray(novelIds) || !novelIds.length) throw new Error('请选择要删除的小说');
  const deletedIds = [];
  for (const novelId of novelIds) {
    try {
      await deleteNovel(ctx, { novelId });
      deletedIds.push(novelId);
    } catch {}
  }
  return { deletedIds };
}

async function batchPinNovels(ctx, { novelIds, pinned = true }) {
  if (!Array.isArray(novelIds) || !novelIds.length) throw new Error('请选择要操作的小说');
  const state = await readingState(ctx);
  const current = Array.isArray(state.pinnedNovels) ? [...state.pinnedNovels] : [];
  const targets = new Set(novelIds);
  const rest = current.filter(id => !targets.has(id));
  state.pinnedNovels = pinned ? [...novelIds, ...rest] : rest;
  await ctx.globalState.set('readingState', state);
  return { pinnedNovels: state.pinnedNovels };
}

async function getNovelCover(ctx, { novelId }) {
  const book = await bookOf(ctx, novelId);
  const file = findCoverFile(book.dir);
  if (!file) return { novelId, dataUrl: '' };
  const ext = path.extname(file).toLowerCase();
  const mime = coverMimeByExt[ext] || 'image/jpeg';
  const buf = await files.readFile(file);
  return { novelId, dataUrl: buf.length ? `data:${mime};base64,${buf.toString('base64')}` : '' };
}

async function listChapters(ctx, { novelId, refresh }, reader) {
  const book = await bookOf(ctx, novelId);
  if (reader) watchBook(ctx, book);
  return { novelId, chapters: await catalog(book, refresh) };
}

function chapterData(rows, row, content) {
  const i = rows.indexOf(row);
  return { ...row, content, wordCount: wordCount(content), prevId: rows[i - 1]?.id ?? null, nextId: rows[i + 1]?.id ?? null };
}

async function readChapter(ctx, { novelId, chapterId, startLine, endLine }, reader) {
  if (startLine > endLine) throw new Error('起始行不能大于结束行');
  const book = await bookOf(ctx, novelId);
  const rows = await directory(book);
  const row = chapterAt(rows, chapterId);
  const chapter = chapterData(rows, row, await readText(book, row));
  if (reader) watchBook(ctx, book);
  if (startLine || endLine) chapter.content = chapter.content.split(/\r?\n/).slice((startLine || 1) - 1, endLine).join('\n');
  return { novelId, chapter };
}

async function batchReadChapters(ctx, { novelId, chapterIds }) {
  if (!Array.isArray(chapterIds)) throw new Error('请提供章节 ID 列表');
  const book = await bookOf(ctx, novelId);
  const rows = await directory(book);
  const ids = new Set(chapterIds.slice(0, 8));
  const pairs = await Promise.all(rows.filter(row => ids.has(row.id)).map(async row =>
    [row.id, chapterData(rows, row, await readText(book, row))]
  ));
  return { novelId, chapters: Object.fromEntries(pairs) };
}

async function saveChapter(ctx, book, row, content, title, isNew = false) {
  const file = inside(book.body, row.fileName);
  await files.writeFile(file, content, { flag: isNew ? 'wx' : 'w' });
  counts.delete(file);
  if (title?.trim() && title.trim() !== row.title) {
    row.title = title.trim();
    book.titles[row.fileName] = row.title;
    await ctx.globalState.set(`titles:${book.dir}`, book.titles);
  }
  if (active?.book.body === book.body) {
    active.book = book;
    active.changed.delete(row.fileName);
  }
  notify(ctx, book, row);
}

async function writeChapter(ctx, { novelId, chapterId, title, content }, append = false) {
  if (typeof content !== 'string') throw new Error('请提供章节正文');
  const book = await bookOf(ctx, novelId);
  let rows = await directory(book);
  const id = idOf(chapterId);
  const existing = append ? chapterAt(rows, id) : rows.find(c => c.id === id);
  let row = existing || chapterInfo(book, `${fileStem(id)}.txt`);
  // 旧章可能是 GB18030 / UTF-16，不能在旧字节流后直接追加 UTF-8。
  if (append) content = await readText(book, row) + content;
  await saveChapter(ctx, book, row, content, title, !existing);
  if (!existing) {
    rows = await directory(book);
    row = chapterAt(rows, row.id);
  }
  const chapter = chapterData(rows, row, content);
  chapter.updatedAt = (await files.stat(inside(book.body, row.fileName))).mtimeMs;
  return { chapter };
}

function txtHeaders(text) {
  const heading = /^[^\S\n]*(?:第([0-9零〇一二两三四五六七八九十百千万]+)([章节回卷集部篇])|Chapter[^\S\n]+(\d+)|序章|序言|楔子|尾声|番外)([^\n]*)/gim;
  const headers = [], frequency = {};
  for (const match of text.matchAll(heading)) {
    const [line, cn, suffix, en, tail] = match;
    const title = line.trim();
    if (title.length > 50 || /[。；]/.test(tail) || (tail && !/^[\s：:、.\-—_（(【\[]/.test(tail))) continue;
    const unit = suffix || (en ? 'Chapter' : '');
    const digits = cn || en || '';
    if (unit) frequency[unit] = (frequency[unit] || 0) + 1;
    headers.push({ index: match.index, title, unit, num: chapterNumber(digits), arabic: /^\d+$/.test(digits) });
  }

  const main = Object.keys(frequency).find(unit => frequency[unit] >= 5 && frequency[unit] >= headers.length * 0.6);
  if (!main) return headers;
  const candidates = headers.filter(h => !h.unit || frequency[h.unit] >= 5);
  const result = [];
  for (let i = 0; i < candidates.length;) {
    const prev = candidates[i++];
    result.push(prev);
    if (prev.unit !== main || prev.num < 5) continue;

    // 一次看完整段回退的小序号；只有后文恢复原编号，才可能是正文中的嵌套引用。
    const start = i;
    while (candidates[i]?.unit === main && candidates[i].num <= 10 && candidates[i].num < prev.num) i++;
    if (start === i) continue;
    const first = candidates[start], next = candidates[i];
    if (next?.unit === main && next.num >= prev.num &&
        (next.index - first.index < 2000 || (first.arabic !== prev.arabic && next.arabic === prev.arabic))) continue;
    for (let j = start; j < i; j++) result.push(candidates[j]);
  }
  return result;
}

function splitTxt(content, title, autoSplit) {
  const text = content.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  if (!text.trim()) throw new Error('TXT 文件没有正文');
  if (!autoSplit) return [{ title, content: text }];
  const headers = txtHeaders(text);
  const chapters = [];
  if (headers.length) {
    const intro = text.slice(0, headers[0].index).trim();
    if (intro.length >= 20) chapters.push({ title: '序言', content: intro });
    for (const [i, match] of headers.entries()) {
      chapters.push({ title: match.title, content: text.slice(match.index, headers[i + 1]?.index).trim() });
    }
    return chapters;
  }
  if (text.length <= 5000) return [{ title, content: text }];
  // 只在目标附近找最近的段落界限，超长单段也能线性切分。
  for (let start = 0; start < text.length;) {
    let end = text.length;
    if (end - start > 5000) {
      const target = start + 4000;
      end = target;
      let distance = Infinity;
      for (const gap of text.slice(target - 1000, target + 1000).matchAll(/\n[^\S\n]*\n/g)) {
        const diff = gap.index - 1000;
        if (Math.abs(diff) < distance) {
          distance = Math.abs(diff);
          end = target + diff;
        }
      }
      if (/[\uDC00-\uDFFF]/.test(text[end])) end++;
    }
    const section = text.slice(start, end).trim();
    if (section) chapters.push({ title: `第${chapters.length + 1}节`, content: section });
    start = end;
  }
  return chapters;
}

// EPUB 只索引 ZIP 中央目录，按需解压文本；不展开图片、字体或写出归档路径。
function openZip(buf) {
  let end = buf.length - 22;
  const min = Math.max(0, end - 65535);
  while (end >= min && buf.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < min) throw new Error('无效的 EPUB：找不到 ZIP 目录');
  const entries = new Map();
  const count = buf.readUInt16LE(end + 10);
  let pos = buf.readUInt32LE(end + 16);
  for (let i = 0; i < count; i++) {
    if (pos + 46 > end || buf.readUInt32LE(pos) !== 0x02014b50) throw new Error('EPUB 中央目录损坏');
    const nameSize = buf.readUInt16LE(pos + 28);
    const name = decodeTextBuffer(buf.subarray(pos + 46, pos + 46 + nameSize));
    entries.set(name, pos);
    pos += 46 + nameSize + buf.readUInt16LE(pos + 30) + buf.readUInt16LE(pos + 32);
  }
  let remaining = 256 * 1024 * 1024;
  function readRaw(name) {
    const entry = entries.get(name);
    if (entry == null) throw new Error(`EPUB 缺少文件：${name}`);
    const method = buf.readUInt16LE(entry + 10);
    const size = buf.readUInt32LE(entry + 20);
    const length = buf.readUInt32LE(entry + 24);
    const local = buf.readUInt32LE(entry + 42);
    if (buf.readUInt16LE(entry + 8) & 1) throw new Error('不支持加密 EPUB');
    if (local + 30 > end || buf.readUInt32LE(local) !== 0x04034b50) throw new Error('EPUB 文件头损坏');
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    if (start + size > end || length > remaining) throw new Error('EPUB 文本越界或过大');
    remaining -= length;
    const data = buf.subarray(start, start + size);
    if (method !== 0 && method !== 8) throw new Error(`不支持的 ZIP 压缩方式：${method}`);
    const raw = method === 8 ? inflateRawSync(data, { maxOutputLength: length || 1 }) : data;
    if (raw.length !== length) throw new Error(`EPUB 文件长度错误：${name}`);
    return raw;
  }
  function read(name) {
    return decodeTextBuffer(readRaw(name)).replace(/<!--[\s\S]*?-->/g, '');
  }
  read.raw = readRaw;
  return read;
}

const entities = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ensp: ' ', emsp: '　',
  ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', mdash: '—', ndash: '–', hellip: '…', middot: '·', copy: '©'
};
function decodeEntities(text) {
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (whole, key) => {
    if (key[0] !== '#') return Object.hasOwn(entities, key.toLowerCase()) ? entities[key.toLowerCase()] : whole;
    const code = Number(key.slice(1).replace(/^x/i, '0x'));
    return code <= 0x10ffff ? String.fromCodePoint(code) : whole;
  });
}

function attributes(tag) {
  const attrs = Object.create(null);
  for (const [, key, , value] of tag.matchAll(/([\w:.-]+)\s*=\s*(["'])([\s\S]*?)\2/g)) attrs[key] = decodeEntities(value);
  return attrs;
}

function epubPath(from, href) {
  const file = href.split(/[?#]/, 1)[0];
  return path.posix.resolve('/', path.posix.dirname(from), decodeURIComponent(file)).slice(1);
}

function htmlText(html) {
  const text = html.replace(/<(head|script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/[\r\n\t ]+/g, ' ')
    .replace(/<\/?(?:p|div|br|h[1-6]|li|section|tr|hr)\b[^>]*>/gi, '\n')
    .replace(/<[^>]*>/g, '');
  return decodeEntities(text).replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

function epubTitles(read, toc) {
  const titles = new Map();
  if (!toc) return titles;
  const xml = read(toc.file).replace(/<(\/?)\w+:/g, '<$1');
  const ncx = toc['media-type'] === 'application/x-dtbncx+xml' || /\.ncx$/i.test(toc.file);
  const nav = !ncx && xml.match(/<nav\b[^>]*(?:epub:type|role)\s*=\s*["'](?:doc-)?toc["'][^>]*>([\s\S]*?)<\/nav>/i);
  const links = ncx
    ? xml.matchAll(/<navLabel\b[^>]*>([\s\S]*?)<\/navLabel>\s*<content\b([^>]*)>/gi)
    : (nav?.[1] || xml).matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi);
  for (const [, first, second] of links) {
    const href = ncx ? attributes(second).src : attributes(first).href;
    const title = htmlText(ncx ? first : second);
    if (!href || !title) continue;
    const file = epubPath(toc.file, href);
    if (!titles.has(file)) titles.set(file, title);
  }
  return titles;
}

function parseEpub(bytes) {
  const read = openZip(bytes);
  const container = read('META-INF/container.xml');
  const root = attributes(container.match(/<(?:\w+:)?rootfile\b[^>]*>/i)?.[0] || '')['full-path'];
  if (!root) throw new Error('EPUB 缺少 OPF 路径');
  const opf = epubPath('', root);
  const xml = read(opf).replace(/<(\/?)\w+:/g, '<$1');
  const manifest = new Map();
  let nav, ncx, coverItem;
  for (const [tag] of xml.matchAll(/<item\b[^>]*>/gi)) {
    const item = attributes(tag);
    if (!item.id || !item.href) continue;
    item.file = epubPath(opf, item.href);
    manifest.set(item.id, item);
    if (/\bnav\b/.test(item.properties) || /(?:^|\/)nav\.xhtml$/i.test(item.file)) nav = item;
    if (/\.ncx$/i.test(item.file)) ncx = item;
    if (/\bcover-image\b/i.test(item.properties || '')) coverItem = item;
  }
  if (!coverItem) {
    for (const [tag] of xml.matchAll(/<meta\b[^>]*>/gi)) {
      const m = attributes(tag);
      if (String(m.name || '').toLowerCase() === 'cover' && m.content && manifest.has(m.content)) {
        coverItem = manifest.get(m.content);
        break;
      }
    }
  }
  if (!coverItem) {
    for (const item of manifest.values()) {
      if (/^image\/(jpeg|jpg|png|webp)$/i.test(item['media-type'] || '') && /cover/i.test(`${item.id} ${item.href}`)) {
        coverItem = item;
        break;
      }
    }
  }
  let cover = null;
  if (coverItem && /^image\/(jpeg|jpg|png|webp)$/i.test(coverItem['media-type'] || '')) {
    try {
      const raw = read.raw(coverItem.file);
      if (raw.length > 0 && raw.length <= 16 * 1024 * 1024) {
        const mt = (coverItem['media-type'] || '').toLowerCase();
        const ext = mt.includes('png') ? '.png' : mt.includes('webp') ? '.webp' : '.jpg';
        cover = { buffer: raw, ext };
      }
    } catch {}
  }
  const spine = xml.match(/<spine\b([^>]*)>([\s\S]*?)<\/spine>/i);
  if (!spine) throw new Error('EPUB 缺少书脊目录');
  const toc = nav || manifest.get(attributes(spine[1]).toc) || ncx;
  const titles = epubTitles(read, toc);
  const chapters = [];
  for (const [tag] of spine[2].matchAll(/<itemref\b[^>]*>/gi)) {
    const item = manifest.get(attributes(tag).idref);
    if (!item || item === toc || item === ncx || !/html/i.test(item['media-type'] || item.file)) continue;
    const html = read(item.file);
    const content = htmlText(html);
    if (wordCount(content) < 15) continue;
    const heading = html.match(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/i) || html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const title = titles.get(item.file) || htmlText(heading?.[1] || '') || `第${chapters.length + 1}章`;
    chapters.push({ title, content });
  }
  return { chapters, cover };
}

async function importBook(ctx, { title, fileName = '', contentBase64, content, autoSplit = true }) {
  const base = path.basename(fileName.replaceAll('\\', '/')).replace(/\.(txt|epub)$/i, '');
  const name = title?.trim() || base;
  const bytes = contentBase64 ? Buffer.from(contentBase64, 'base64') : null;
  const isEpub = /\.epub$/i.test(fileName);
  let chapters, cover = null;
  if (isEpub) {
    const parsed = parseEpub(bytes || Buffer.from(content || '', 'base64'));
    chapters = parsed.chapters;
    cover = parsed.cover;
  } else {
    chapters = splitTxt(bytes ? decodeTextBuffer(bytes) : content || '', name, autoSplit);
  }
  if (!chapters.length) throw new Error('未找到可导入的正文');
  const book = await createBook(ctx, name, true);
  let totalWords = 0;
  for (let i = 0; i < chapters.length; i += 16) {
    await Promise.all(chapters.slice(i, i + 16).map((chapter, j) => {
      totalWords += wordCount(chapter.content);
      const number = String(i + j + 1).padStart(4, '0');
      const stem = fileStem(`${number}_${chapter.title.slice(0, 64)}`);
      return files.writeFile(inside(book.body, `${stem}.txt`), chapter.content, { flag: 'wx' });
    }));
  }
  let hasCover = false;
  if (cover?.buffer?.length) {
    try {
      await files.writeFile(path.join(book.dir, `.cover${cover.ext}`), cover.buffer);
      hasCover = true;
    } catch {}
  }
  return {
    novelId: book.id, title: book.id, novelDir: book.dir,
    importedChapters: chapters.length, wordCount: totalWords, hasCover
  };
}

async function searchNovel(ctx, { novelId, query, limit = 30 }) {
  if (typeof query !== 'string' || !query) throw new Error('检索词不能为空');
  limit = Math.max(1, Math.min(300, Math.trunc(limit) || 30));
  const book = await bookOf(ctx, novelId);
  const matches = [];
  for (const row of await directory(book)) {
    const text = await readText(book, row);
    let line = 1, newline = text.indexOf('\n');
    for (let offset = text.indexOf(query); offset !== -1; offset = text.indexOf(query, offset + query.length)) {
      while (newline !== -1 && newline < offset) {
        line++;
        newline = text.indexOf('\n', newline + 1);
      }
      const snippet = text.slice(Math.max(0, offset - 50), offset + query.length + 50);
      matches.push({ chapterId: row.id, chapterTitle: row.title, offset, length: query.length, line, snippet });
      if (matches.length >= limit) return { matches };
    }
  }
  return { matches };
}

function locateExcerpt(text, original, hint) {
  if (Number.isFinite(hint) && hint >= 0 && hint <= text.length + 32) {
    const center = Math.trunc(hint);
    if (text.startsWith(original, center)) return center;
    const start = Math.max(0, center - 32);
    const window = text.slice(start, center + 32 + original.length);
    const nearby = window.indexOf(original);
    if (nearby !== -1 && nearby === window.lastIndexOf(original)) return start + nearby;
  }
  const pos = text.indexOf(original);
  return pos !== -1 && text.indexOf(original, pos + 1) !== -1 ? -2 : pos;
}

async function replaceExcerpt(ctx, { novelId, chapterId, originalText, replacementText, offsetHint }) {
  if (typeof originalText !== 'string' || !originalText || typeof replacementText !== 'string') {
    throw new Error('请提供非空原文和替换文本');
  }
  const book = await bookOf(ctx, novelId);
  const rows = await directory(book);
  const row = chapterAt(rows, chapterId);
  const text = await readText(book, row);
  const replacedAt = locateExcerpt(text, originalText, offsetHint);
  if (replacedAt < 0) {
    const error = replacedAt === -1 ? '未找到原文，请重新读取章节' : '原文命中多处，请提供准确位置或更长的原文';
    return { ok: false, conflict: true, error };
  }
  let left = replacedAt, right = left + originalText.length;
  if (!replacementText) {
    // 仅收拢删段接缝，不改动本章其他刻意留白。
    while (left && text[left - 1] === '\n') left -= text[left - 2] === '\r' ? 2 : 1;
    while (text[right] === '\n' || text.startsWith('\r\n', right)) right += text[right] === '\r' ? 2 : 1;
    replacementText = (text.slice(left, replacedAt) + text.slice(replacedAt + originalText.length, right))
      .replace(/(?:\r?\n){3,}/, '\n\n');
  }
  const content = text.slice(0, left) + replacementText + text.slice(right);
  await saveChapter(ctx, book, row, content);
  return { chapter: chapterData(rows, row, content), replacedAt, delta: content.length - text.length };
}

async function replaceInNovel(ctx, { novelId, chapterId, search, replace, all }) {
  if (typeof search !== 'string' || !search || typeof replace !== 'string') throw new Error('请提供非空查找词和替换文本');
  const book = await bookOf(ctx, novelId);
  const rows = await directory(book);
  const updatedChapters = [];
  let replacements = 0;
  const substitute = () => { replacements++; return replace; };
  for (const row of chapterId == null ? rows : [chapterAt(rows, chapterId)]) {
    const text = await readText(book, row);
    if (!text.includes(search)) continue;
    const result = all ? text.replaceAll(search, substitute) : text.replace(search, substitute);
    await saveChapter(ctx, book, row, result);
    updatedChapters.push(row.id);
    if (!all) break;
  }
  return { replacements, updatedChapters };
}

function referenceFile(book, relativePath) {
  const [dir, ...parts] = relativePath.replaceAll('\\', '/').split('/');
  if (!referenceDirs.includes(dir)) throw new Error('仅可访问参考书籍与设定、参考文风目录');
  return inside(path.join(book.dir, dir), parts.join('/'));
}

async function listReferences(ctx, { novelId }) {
  const book = await bookOf(ctx, novelId);
  const references = [];
  async function visit(relative) {
    for (const entry of await files.readdir(inside(book.dir, relative), { withFileTypes: true })) {
      const name = `${relative}/${entry.name}`;
      if (entry.isDirectory()) await visit(name);
      else if (entry.isFile()) references.push(name);
    }
  }
  for (const dir of referenceDirs) if (fs.existsSync(path.join(book.dir, dir))) await visit(dir);
  return { references: references.sort(collator.compare) };
}

const fishModels = {
  's3-pro': 'S3 Pro · 旗舰', 's3-pro-free': 'S3 Pro Free · 免费', 'drama-3': 'Drama 3 · 戏剧有声书',
  's2.1-pro': 'S2.1 Pro', 's2.1-pro-free': 'S2.1 Pro Free · 免费', 's2-pro': 'S2 Pro',
  s1: 'S1 · 旧版', 'speech-1.6': 'Speech 1.6 · 旧版', 'speech-1.5': 'Speech 1.5 · 旧版'
};

// 引擎来自 TTS 的 model 枚举或兼容服务的模型列表；/model 中的社区音色不是引擎。
function fishEngineIds(spec) {
  if (!spec.paths) {
    const rows = Array.isArray(spec) ? spec : spec.models || spec.data || [];
    return rows.map(row => typeof row === 'string' ? row : row.id).filter(Boolean);
  }
  const resolve = obj => obj?.$ref ? obj.$ref.slice(2).split('/').reduce((s, key) => s?.[key], spec) : obj;
  const route = spec.paths['/v1/tts'] || spec.paths['/tts'];
  const op = route?.post;
  const param = [...route?.parameters || [], ...op?.parameters || []].map(resolve).find(p => p?.name?.toLowerCase() === 'model');
  const body = resolve(op?.requestBody?.content?.['application/json']?.schema);
  const schema = resolve(param?.schema || body?.properties?.model);
  return [schema, ...schema?.anyOf || [], ...schema?.oneOf || []].flatMap(item => {
    const type = resolve(item);
    return type?.enum || (type?.const ? [type.const] : []);
  });
}

async function fetchFishModels(ctx, { fishApiUrl, fishApiKey }) {
  const base = (fishApiUrl || defaults.ttsConfig.fishApiUrl).trim().replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(base)) throw new Error('请填写 HTTP 或 HTTPS 的 Fish API URL');
  const headers = fishApiKey ? { Authorization: `Bearer ${fishApiKey}` } : {};
  async function get(path) {
    const res = await fetch(base + path, { headers, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }
  const [spec, list, community] = await Promise.allSettled([
    get('/openapi.json').then(fishEngineIds), get('/v1/models').then(fishEngineIds),
    get('/model?language=zh&sort_by=score&page_size=24')
  ]);
  const models = { ...fishModels };
  const remote = new Set([...(spec.value || []), ...(list.value || [])]);
  for (const id of remote) if (typeof id === 'string' && !Object.hasOwn(models, id)) models[id] = id;
  const data = community.value;
  const rows = Array.isArray(data) ? data : data?.items || data?.data;
  const voices = (Array.isArray(rows) ? rows : []).map(v => ({
    id: v._id || v.id, title: v.title || v.name, author: v.author?.nickname || v.author?.name || v.author?.username || (typeof v.author === 'string' ? v.author : ''),
    languages: v.languages || [], free: v.is_free ?? v.free, likes: v.like_count ?? v.likes, uses: v.task_count ?? v.use_count
  })).filter(v => v.id);
  return { models, voices, remoteCount: remote.size, voiceError: community.reason?.message || (!Array.isArray(rows) ? '音色响应格式无效' : '') };
}

async function proxyTts(ctx, args) {
  const { url, method = 'POST', headers, bodyBase64 } = args;
  if (!/^https?:\/\//i.test(url)) throw new Error('TTS 仅支持 HTTP 或 HTTPS 地址');
  const requestHeaders = new Headers(headers);
  let { bodyJson } = args;
  // 阅读器也可直接传试听参数；显式请求体优先，保持二进制和 JSON 透传。
  if (bodyBase64 == null && bodyJson == null && args.text) {
    if (args.apiKey) requestHeaders.set('authorization', `Bearer ${args.apiKey}`);
    if (args.mode === 'fish') requestHeaders.set('model', args.model || defaults.ttsConfig.fishModel);
    bodyJson = {
      text: args.text, format: 'mp3', reference_id: args.referenceId || undefined,
      // 阅读器在 Audio.playbackRate 调速，不能在服务端重复加速。
      prosody: { speed: 1, volume: args.volumeDb ?? 0 }
    };
    if (args.mode === 'custom' && args.voice) bodyJson.voice = args.voice;
  }
  let body;
  if (bodyBase64 != null) {
    body = Buffer.from(bodyBase64, 'base64');
  } else if (bodyJson != null) {
    if (!requestHeaders.has('content-type')) requestHeaders.set('content-type', 'application/json');
    body = typeof bodyJson === 'string' ? bodyJson : JSON.stringify(bodyJson);
  }
  const response = await fetch(new URL(url), { method, headers: requestHeaders, body, signal: AbortSignal.timeout(60000) });
  const status = response.status;
  if (!response.ok) return { ok: false, status, error: (await response.text()) || `TTS HTTP ${status}` };
  return {
    status, mimeType: response.headers.get('content-type') || 'audio/mpeg',
    audioBase64: Buffer.from(await response.arrayBuffer()).toString('base64')
  };
}

let latestReviewSession = null;
let pendingOpenIntent = null;

function setOpenIntent(intent) {
  pendingOpenIntent = { ...intent, at: Date.now() };
}

function takeOpenIntent() {
  if (!pendingOpenIntent) return null;
  const intent = pendingOpenIntent;
  pendingOpenIntent = null;
  if (Date.now() - intent.at > 15000) return null;
  return intent;
}

async function storeReview(ctx, session) {
  await ctx.globalState.set('reviewSession', session);
  latestReviewSession = session;
  return { session };
}

function startReview(ctx, title = '', content = '', source = { novelId: '', chapterId: '' }) {
  content = String(content ?? '');
  if (!content.trim()) throw new Error('待批注正文不能为空，请提供 content 或指定有正文的书库章节');
  return storeReview(ctx, {
    id: randomUUID(), title, source, originalText: content, paragraphs: null, updatedAt: Date.now()
  });
}

// onLoad 的 ctx 绑定 __global__；action 的 ctx 则只会投递到同会话的面板。
let globalCtx, liveState = null, liveTimer;
let livePatch = {};
const clientSequences = new Map();

async function flushLiveState() {
  clearTimeout(liveTimer);
  if (!Object.keys(livePatch).length) return;
  const partial = livePatch;
  livePatch = {};
  return actions.saveReadingState(globalCtx, { partial });
}

function publishLiveState(ctx, state) {
  const updatedAt = Math.max(Date.now(), (liveState?.updatedAt || 0) + 1);
  liveState = { ...state, updatedAt };
  (globalCtx || ctx).emitToPanel('readerSync', liveState);
  return updatedAt;
}

function syncLiveState(ctx, data) {
  const { clientId, seq, view, novelId, chapterId, charOffset, pageIndex, scrollRatio, overlayOpen, dockPanel, activeModal, prefs } = data;
  const broadcast = data.broadcast !== false;
  let updatedAt = 0;
  if (broadcast) {
    if (!clientId || !Number.isSafeInteger(seq) || seq <= (clientSequences.get(clientId) || 0)) return { ignored: true };
    clientSequences.set(clientId, seq);
    pendingOpenIntent = null;
    updatedAt = publishLiveState(ctx, { clientId, seq, view, novelId, chapterId, charOffset, pageIndex, scrollRatio, overlayOpen, dockPanel, activeModal, prefs });
  }

  // 关闭广播时共享快照不变，本地进度仍按书合并后串行写盘。
  if (prefs) livePatch.prefs = { ...livePatch.prefs, ...prefs };
  if (novelId && view === 'reader') {
    livePatch.currentNovelId = novelId;
    livePatch.currentChapterId = chapterId;
    livePatch.progressMap ??= {};
    if (chapterId) livePatch.progressMap[novelId] = { chapterId, charOffset, scrollRatio, updatedAt: updatedAt || Date.now() };
  }
  if (Object.keys(livePatch).length) {
    clearTimeout(liveTimer);
    liveTimer = setTimeout(() => flushLiveState().catch(err => console.error('保存阅读进度失败', err)), 400);
  }
  return { updatedAt, broadcast };
}

const importAction = writer(importBook);
const actions = {
  fetchFishModels, syncLiveState,
  getLiveState(ctx, args = {}) {
    const since = Number(args?.sinceUpdatedAt || 0);
    if (!liveState) return { changed: false, liveState: null, updatedAt: 0 };
    if (since > 0 && liveState.updatedAt <= since) return { changed: false, updatedAt: liveState.updatedAt };
    return { changed: true, liveState, updatedAt: liveState.updatedAt };
  },
  getReviewSession: writer(async ctx => {
    latestReviewSession ??= await ctx.globalState.get('reviewSession') ?? null;
    return { session: latestReviewSession };
  }),
  saveReviewSession: writer(async (ctx, { session }) => {
    // 旧面板迟到的防抖保存不能覆盖刚推送的新稿。
    const current = latestReviewSession ?? await ctx.globalState.get('reviewSession');
    if (!session?.id || !current || current.id !== session.id) throw new Error('稿件已切换，请刷新批注面板');
    return storeReview(ctx, session);
  }),
  clearReviewSession: writer(ctx => storeReview(ctx, null)),
  openReviewText: writer(async (ctx, { title, content }) => startReview(ctx, title, content)),
  async getOverview(ctx) {
    return { ...await listNovels(ctx), defaultNovelsRoot: defaultRootOf(ctx), readingState: await readingState(ctx), fishModels };
  },
  async openNovelsRoot(ctx) {
    if (process.env.NAILONG_HEADLESS === '1') throw new Error('当前为无头服务模式，无法打开本机文件夹');
    const root = await rootOf(ctx);
    await files.mkdir(root, { recursive: true });
    const options = { detached: true, stdio: 'ignore' };
    const child = process.platform === 'win32'
      ? spawn('explorer.exe', [root], { ...options, windowsHide: false })
      : spawn(process.platform === 'darwin' ? 'open' : 'xdg-open', [root], options);
    child.on('error', () => {});
    child.unref();
    return { novelsRoot: root };
  },
  setNovelsRoot: writer(async (ctx, { novelsRoot, migrate = true, resetDefault = false }) => {
    const input = String(novelsRoot || '').trim();
    if (!resetDefault && !input) throw new Error('书库路径不能为空');
    const defaultNovelsRoot = defaultRootOf(ctx);
    const nextRoot = resetDefault ? defaultNovelsRoot : path.resolve(input);
    const prevRoot = await rootOf(ctx);
    const migratedIds = [], skippedIds = [];
    const result = async changed => ({
      ...await listNovels(ctx), defaultNovelsRoot, prevRoot, changed,
      migratedCount: migratedIds.length, migratedIds, skippedIds, readingState: await readingState(ctx)
    });
    if (!path.relative(prevRoot, nextRoot)) return result(false);
    if (migrate && (isSubdir(prevRoot, nextRoot) || isSubdir(nextRoot, prevRoot))) {
      throw new Error('开启自动迁移时，新书库路径不能与原书库存在父子包含关系');
    }
    await files.mkdir(nextRoot, { recursive: true });
    stopWatching();
    if (migrate && fs.existsSync(prevRoot)) {
      for (const entry of await files.readdir(prevRoot, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue;
        const src = path.join(prevRoot, entry.name);
        if (!await inspectBook(src, entry.name)) continue;
        const dst = path.join(nextRoot, entry.name);
        if (fs.existsSync(dst)) {
          skippedIds.push(entry.name);
          continue;
        }
        try {
          await files.rename(src, dst);
        } catch (err) {
          if (err.code !== 'EXDEV') throw err;
          await files.cp(src, dst, { recursive: true, force: false, errorOnExist: true });
          await files.rm(src, { recursive: true, force: true });
        }
        const titles = await ctx.globalState.get(`titles:${src}`);
        if (titles && Object.keys(titles).length) {
          await ctx.globalState.set(`titles:${dst}`, titles);
          await ctx.globalState.set(`titles:${src}`, {});
        }
        migratedIds.push(entry.name);
      }
    }
    await ctx.globalState.set('novelsRoot', resetDefault || !path.relative(defaultNovelsRoot, nextRoot) ? '' : nextRoot);
    counts.clear();
    return result(true);
  }),
  createNovel: writer(async (ctx, { title }) => {
    const book = await createBook(ctx, title);
    const state = await readingState(ctx);
    const novel = await summary(book, state);
    return { novel, novelDir: book.dir };
  }),
  deleteNovel: writer(deleteNovel),
  batchDeleteNovels: writer(batchDeleteNovels),
  batchPinNovels: writer(batchPinNovels),
  getNovelCover,
  listChapters, readChapter, batchReadChapters, searchNovel, proxyTts,
  writeChapter: writer((ctx, args) => writeChapter(ctx, args)),
  replaceExcerpt: writer(replaceExcerpt),
  replaceAll: writer(async (ctx, { novelId, search, replace }) => {
    const { updatedChapters, replacements } = await replaceInNovel(ctx, { novelId, search, replace, all: true });
    return { chaptersModified: updatedChapters.length, totalReplacements: replacements, updatedChapters };
  }),
  importBook: importAction,
  importTxt: importAction,
  async getReadingState(ctx) { return { state: await readingState(ctx) }; },
  resetPrefs: writer(async ctx => {
    delete livePatch.prefs;
    const state = await readingState(ctx);
    state.prefs = { ...defaults.prefs };
    await ctx.globalState.set('readingState', state);
    if (liveState) publishLiveState(ctx, { ...liveState, prefs: state.prefs });
    return { state, prefs: state.prefs };
  }),
  saveReadingState: writer(async (ctx, { partial }) => {
    const state = mergeState(await readingState(ctx), partial || {});
    if (partial?.currentNovelId) {
      state.lastReadAtMap = { ...(state.lastReadAtMap || {}), [partial.currentNovelId]: Date.now() };
    }
    if (partial?.progressMap && typeof partial.progressMap === 'object') {
      const nextMap = { ...(state.lastReadAtMap || {}) };
      for (const [nid, prog] of Object.entries(partial.progressMap)) {
        if (prog && typeof prog === 'object') nextMap[nid] = Number(prog.updatedAt || Date.now());
      }
      state.lastReadAtMap = nextMap;
    }
    await ctx.globalState.set('readingState', state);
    if (active && state.currentNovelId !== active.book.id && partial?.currentNovelId != null) stopWatching();
    return { state };
  }),
  requestOpenView: async (ctx, { view = 'shelf', novelId = '', chapterId = '' }) => {
    setOpenIntent({ view, novelId, chapterId });
    ctx.emitToPanel('openView', { view, novelId, chapterId });
    return { view, novelId, chapterId };
  },
  consumeOpenIntent: async () => ({ intent: takeOpenIntent() })
};

function pluginPaths(ctx) {
  return {
    pluginDir: __dirname,
    presetsDir: path.join(__dirname, 'presets'),
    skillsDir: path.join(__dirname, 'skills'),
    originalsDir: path.join(__dirname, 'skills', 'novel-fanfic', 'references', 'originals'),
    hostDataDir: ctx.hostDataDir
  };
}

const tools = {
  async list_novels(ctx) { return { ...await listNovels(ctx), pluginPaths: pluginPaths(ctx) }; },
  create_novel: actions.createNovel,
  delete_novel: actions.deleteNovel,
  list_chapters: listChapters,
  read_chapter: readChapter,
  write_chapter: actions.writeChapter,
  append_chapter: writer((ctx, args) => writeChapter(ctx, args, true)),
  search_novel: searchNovel,
  replace_excerpt: actions.replaceExcerpt,
  replace_in_novel: writer(replaceInNovel),
  list_references: listReferences,
  async read_reference(ctx, { novelId, relativePath }) {
    const file = referenceFile(await bookOf(ctx, novelId), relativePath);
    return { relativePath, content: await readFileText(file) };
  },
  write_reference: writer(async (ctx, { novelId, relativePath, content }) => {
    const file = referenceFile(await bookOf(ctx, novelId), relativePath);
    await files.mkdir(path.dirname(file), { recursive: true });
    await files.writeFile(file, content, 'utf8');
    return { relativePath };
  }),
  async get_reading_state(ctx) {
    const state = await readingState(ctx);
    // 阅读端需要密钥，向模型返回进度时不回传凭据。
    const { fishApiKey, customApiKey, ...ttsConfig } = state.ttsConfig;
    return { state: { ...state, ttsConfig }, pluginPaths: pluginPaths(ctx) };
  },
  async open_reader(ctx, { novelId, chapterId = '' }) {
    const book = await bookOf(ctx, novelId);
    if (chapterId) chapterAt(await directory(book), chapterId);
    watchBook(ctx, book);
    setOpenIntent({ view: 'reader', novelId, chapterId });
    ctx.emitToPanel('openReader', { novelId, chapterId });
    if (typeof ctx.openPanel === 'function') ctx.openPanel({ view: 'reader', novelId, chapterId });
    return { novelId, chapterId };
  },
  open_review_panel: writer(async (ctx, { title = '', content = '', novelId = '', chapterId = '' }) => {
    let source;
    if (novelId && !content) {
      if (!chapterId) {
        const rows = await directory(await bookOf(ctx, novelId));
        chapterId = rows.at(-1)?.id;
        if (!chapterId) throw new Error('该小说还没有可批注的章节');
      }
      const { chapter } = await readChapter(ctx, { novelId, chapterId });
      title ||= chapter.title;
      content = chapter.content;
      source = { novelId, chapterId: chapter.id };
    }
    const { session } = await startReview(ctx, title, content, source);
    setOpenIntent({ view: 'review', session });
    ctx.emitToPanel('openReview', { session });
    if (typeof ctx.openPanel === 'function') ctx.openPanel({ view: 'review', sessionId: session.id });
    return { sessionId: session.id, title: session.title, charCount: session.originalText.length };
  })
};

module.exports = {
  async onLoad(ctx) {
    globalCtx = ctx;
    await files.mkdir(await rootOf(ctx), { recursive: true });
  },
  async onUnload() {
    stopWatching();
    await flushLiveState();
    await pendingWrite;
    globalCtx = liveState = null;
    clientSequences.clear();
    latestReviewSession = null;
    counts.clear();
  },
  async onAction(action, payload, ctx) {
    try {
      if (!Object.hasOwn(actions, action)) throw new Error(`未知书库操作：${action}`);
      return { ok: true, ...await actions[action](ctx, payload || {}, true) };
    } catch (error) {
      return { ok: false, error: error.message };
    }
  },
  async handleTool(toolName, args, ctx) {
    try {
      if (!Object.hasOwn(tools, toolName)) throw new Error(`未知书库工具：${toolName}`);
      const data = await tools[toolName](ctx, args || {});
      if (data.ok === false) return { success: false, error: data.error, data };
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};
