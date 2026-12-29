'use strict';

const path = require('node:path');
const Module = require('node:module');
const env = process.env;
const root = path.resolve(__dirname, '../../../..');
const loader = path.resolve(env.NAILONG_CORE_LOADER || path.join(root, 'resources/app/dist/coreLoader.js'));

// 同一构建还导出桌面更新器等组件。仅隔离该模块的 Electron 引用，不改全局 require。
const core = new Module(loader, module);
const load = core.require.bind(core);
core.require = id => id === 'electron' ? {} : load(id);
core.load(loader);
const { startNailongServer } = core.exports;

async function main() {
  const server = await startNailongServer({
    host: env.NAILONG_HOST || '0.0.0.0',
    port: Number(env.NAILONG_PORT || 4242),
    staticDir: path.resolve(env.NAILONG_STATIC_DIR || path.join(root, 'resources/web-dist')),
    dataDir: path.resolve(env.NAILONG_DATA_DIR || path.join(root, 'data')),
    initialCwd: path.resolve(env.NAILONG_CWD || process.cwd())
  });
  let closing;
  const stop = () => { closing ??= server.close().then(() => process.exit(0), fail); };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
  console.log(`工作台：${server.url}`);

  if (!env.NAILONG_REMOTE_ORIGIN) return;
  const { remote } = server;
  await remote.enable({ address: '127.0.0.1', port: 8787 });
  await remote.openTunnelOrigin(8788);
  remote.setTunnelUrl(env.NAILONG_REMOTE_ORIGIN);
  if (!process.argv.includes('--pair') || !process.stdin.isTTY) return;

  const io = require('node:readline/promises').createInterface({ input: process.stdin, output: process.stdout });
  io.on('SIGINT', stop);
  console.log((await remote.pair(env.NAILONG_PAIR_SCOPE || '*', 'tunnel')).url);
  const code = await io.question('在 iOS 导入上方链接后，输入手机显示的六位核对码：');
  io.close();
  const device = remote.status().pending.find(p => p.verification === code.trim());
  if (!device) throw new Error('核对码不匹配或已过期，未批准配对');
  await remote.approve(device.id, true);
  console.log(`已配对：${device.name}。按 Ctrl+C 停止前台服务。`);
}

function fail(error) { console.error(error); process.exit(1); }
main().catch(fail);
