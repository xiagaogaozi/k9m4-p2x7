# 奶龙小说工坊：Linux VPS 无头部署

下文按 `/opt/nailong-ark` 和 `ark.example.com` 举例。将域名换成自己的域名并解析到 VPS。公网仅开放 HTTPS、证书签发所需的 HTTP 和受限的 SSH；**不要直接暴露工作台 4242 或网关 8787、8788**。iOS 连接的是带配对校验的远程网关，不是工作台地址。

## 1. 准备文件与 Node.js

在提供 Node.js 20+ 的 Debian/Ubuntu 上可用 `sudo apt update && sudo apt install nodejs npm`。用 `node -v` 确认版本；发行版过旧时改装 Node.js 官方当前 LTS。`command -v node` 若不是 `/usr/bin/node`，请同步修改服务的 `ExecStart`，确保服务账号可执行。

按原层级上传同一版本的以下文件，保留目录名：

- `resources/app/`：包含 `dist/coreLoader.js`、其余运行文件和 `package.json`；不要使用 Windows 的 `node_modules`。
- `resources/web-dist/`：完整网页资源，包括 `mobile/`。保留发行包配套的 `resources/edition.json`、`resources/release-meta.json`（如有）。
- `data/plugins/novel-studio/`：整个插件，含 `host.js`、`reader.css`、`presets/` 和 `deploy/`。按需迁移 `data/novels/` 或其他可信配置；不要把本机凭据随包公开分发。

```sh
cd /opt/nailong-ark
sudo useradd --system --user-group --home-dir /opt/nailong-ark/data --shell /usr/sbin/nologin nailong
npm install --prefix resources/app --omit=dev
sudo chown -R nailong:nailong data
sudo chmod 700 data
```

账号只需创建一次。由部署账号安装 Linux 依赖，`resources/` 对服务账号只需可读。启动器用 Node 直接加载核心，仅在该模块内隔离桌面组件的 Electron 引用，不启动图形桌面。

## 2. 启用小说创作模式的 Team 工具

奶龙方舟 **`v2.4.2+`** 已原生支持在插件 `plugin.json` 的 `promptModes` 中通过 `"enableTeam": true` 与 `"teamWritePolicy": "unrestricted"` 放开 Team 工具，本插件已完成原生声明，**无需再对 `resources/app/dist/coreLoader.js` 打补丁**。部署后只需在方舟设置中启用 Team 并配置模型候选池，进入「小说创作」模式即可直接使用 `nailong_team_*`。

## 3. systemd 运行

```sh
cd /opt/nailong-ark
sudo install -m 0644 data/plugins/novel-studio/deploy/nailong-ark.service /etc/systemd/system/
printf '%s\n' 'NAILONG_REMOTE_ORIGIN=https://ark.example.com' | sudo tee /etc/nailong-ark.env
sudo systemctl daemon-reload
sudo systemctl enable --now nailong-ark
sudo systemctl status nailong-ark
sudo journalctl -u nailong-ark -n 50 --no-pager
```

启动器默认监听 `0.0.0.0:4242`，**服务模板改为 `127.0.0.1:4242`**。`/etc/nailong-ark.env` 可逐行设置 `NAILONG_HOST`、`NAILONG_PORT`、`NAILONG_CORE_LOADER`、`NAILONG_STATIC_DIR`、`NAILONG_DATA_DIR`、`NAILONG_CWD` 和 `NOVEL_STUDIO_ROOT`。静态目录、数据目录默认分别是安装根下的 `resources/web-dist` 和 `data`；工作目录默认为当前目录，模板指定为可写的 `data`。改配置后重启服务。

`NAILONG_REMOTE_ORIGIN` 必须是公网 HTTPS 域名根地址，不带路径或自定义端口。设置后启动本机网关 8787 和 HTTP 反代入口 8788；省略时只启动工作台。如仅从电脑管理，可用 `ssh -L 4242:127.0.0.1:4242 用户名@VPS` 后访问 `http://127.0.0.1:4242`。

## 4. HTTPS 与 WebSocket 反代（二选一）

保留原始 Host，转发整个站点到 `127.0.0.1:8788`。不要改写路径或将 `/ws` 单独转给工作台。网关会核对域名和 `X-Forwarded-Proto`。

**Caddy**：写入 `/etc/caddy/Caddyfile` 后 `sudo systemctl reload caddy`。Caddy 自动签发证书并转发 WebSocket。

```caddyfile
ark.example.com {
    reverse_proxy 127.0.0.1:8788
}
```

**Nginx**：先为该域名签发有效证书，将下列配置放入 `http` 区块包含的站点文件，再执行 `sudo nginx -t && sudo systemctl reload nginx`。

```nginx
map $http_upgrade $ark_connection {
    default upgrade;
    ''      close;
}
server {
    listen 443 ssl;
    server_name ark.example.com;
    ssl_certificate /etc/letsencrypt/live/ark.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/ark.example.com/privkey.pem;
    location / {
        proxy_pass http://127.0.0.1:8788;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto https;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection $ark_connection;
        proxy_read_timeout 3600s;
        proxy_buffering off;
    }
}
```

## 5. iPhone 添加 VPS 主机

首次配对在交互式 SSH 终端进行，不把邀请链接写入 systemd 日志。下例使用模板的默认目录；如改过核心或数据目录，前台命令也须传入一致的环境变量。

```sh
cd /opt/nailong-ark
sudo systemctl stop nailong-ark
sudo -u nailong -H env NAILONG_HOST=127.0.0.1 NAILONG_CWD=/opt/nailong-ark/data \
  NAILONG_REMOTE_ORIGIN=https://ark.example.com \
  /usr/bin/node data/plugins/novel-studio/deploy/vps-headless-start.cjs --pair
```

1. 打开 [nailong-ark-remote-ios](https://github.com/xiagaogaozi/nailong-ark-remote-ios) 的添加主机/配对入口，导入终端输出的**完整邀请链接**，保留 `#pair=...` 及其后参数。若该版本只支持扫码，将完整链接在可信本机离线生成二维码后扫描，不要上传到在线转码网站。
2. 在三分钟内把本机 iPhone 显示的六位核对码输入 SSH 终端并回车。只批准本人正在操作的设备。默认邀请范围为全部会话；需要限定时在 `env` 后增加 `NAILONG_PAIR_SCOPE=已有会话ID`。
3. 看到已配对且手机已保存主机后，按 `Ctrl+C` 结束前台进程，执行 `sudo systemctl start nailong-ark`，从主机列表重新连接。进入方舟后选择「小说创作」模式。链接过期则重新运行前台配对命令。

## 6. 升级与回退

先停服并备份 `data/` 与外置书库，随后更新配套的 `resources/app/` 与 `resources/web-dist/`，重装 Linux 依赖即可重启服务（`v2.4.2+` 已由 `plugin.json` 原生声明 Team 能力，升级后无需重打 `coreLoader.js` Team 补丁）。若此前在旧版本对 `coreLoader.js` 打过历史补丁，升级替换为新版官方 `coreLoader.js` 后可清理遗留的 `.novel-studio.bak`。
