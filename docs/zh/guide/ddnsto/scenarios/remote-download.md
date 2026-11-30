# 远程下载

> ⬇️ 随时随地控制家里的下载任务 

> ⏱️ 预计配置时间：10 分钟

> 📱 支持：Aria2、qBittorrent、Transmission、百度云

---

## 支持方案对比

| 下载工具 | 适用场景 | 难度 | 推荐度 |
|---------|---------|------|--------|
| Aria2 | 通用下载、HTTP/BT/磁力 | ⭐⭐⭐ | ⭐⭐⭐ |
| qBittorrent | BT 下载首选 | ⭐⭐ | ⭐⭐⭐ |
| Transmission | 轻量级 BT | ⭐⭐ | ⭐⭐ |
| BaiduPCS | 百度云下载 | ⭐⭐ | ⭐⭐ |

---

## Aria2 远程下载

### 1. 安装 Aria2

#### iStoreOS/OpenWrt

1. iStore商店/软件中心搜索安装 Aria2
2. 启用 Aria2，设置 RPC 认证令牌
3. 设置下载目录

![Aria2设置](../resources/cloudapp/cloudapp-aria2-1.jpeg)

#### Docker 安装（通用）

```bash
docker run -d \
    --name aria2-pro \
    --restart unless-stopped \
    --network host \
    -e PUID=$UID \
    -e PGID=$GID \
    -e RPC_SECRET=你的令牌 \
    -e RPC_PORT=6880 \
    -v $PWD/aria2-config:/config \
    -v $PWD/downloads:/downloads \
    p3terx/aria2-pro
```

**参数说明：**
- `RPC_SECRET`: 设置 RPC 密码，记住后面要用
- `RPC_PORT`: RPC 端口，默认 6880
- `/downloads`: 下载目录映射

---

### 2. 配置 AriaNg（Web 管理界面）

1. 确保 Aria2 已启动
2. 访问 AriaNg 控制台（OpenWrt 通常在服务菜单中）
3. 配置 RPC 连接：
   - **RPC地址**: `路由器IP`
   - **RPC密钥**: 上一步设置的 `RPC_SECRET`

![AriaNg设置](../resources/cloudapp/cloudapp-aria2-lede4.jpeg)

4. 重载后显示已连接

![连接成功](../resources/cloudapp/cloudapp-aria2-lede5.jpeg)

---

### 3. 配置 DDNSTO 远程下载

登录 [DDNSTO 控制台](https://www.ddnsto.com/app/?utm_source=docs&utm_medium=documentation#/login) → 选择设备 → 远程应用 → "添加应用" → 选择 **"Aria2远程"**

![添加远程下载](../resources/cloudapp/cloudapp-aria2-3.jpeg)

   - **应用名称**: 自定义，如 "家中下载"
   - **RPC 地址**: `http://路由器IP:6880/jsonrpc`
   - **密码**: 前面设置的 `RPC_SECRET`

![添加远程下载](../resources/cloudapp/cloudapp-aria2-4.jpeg)

   - **"添加完成"** 后 → 远程应用 → 点击刚添加的 **"Aria2应用"** 连接即可

![远程界面](../resources/cloudapp/cloudapp-aria2-5.jpeg)

---

### 4. 开始下载

1. 进入远程 Aria2 界面
2. 点击 **"新建"**
3. 粘贴下载链接（HTTP/BT/磁力链接）
4. 点击开始下载

![新建任务](../resources/cloudapp/cloudapp-aria2-6.jpeg)

---

## qBittorrent 远程下载

### 1. 安装 qBittorrent

在 Docker 或 NAS 上安装 qBittorrent，注意记录 WebUI 端口（默认 8080）。

### 2. 配置 qBittorrent

1. 进入 qBittorrent WebUI 设置
2. **关闭 CSRF 保护**（必须！否则 DDNSTO 无法访问）

![关闭CSRF](../resources/scene/scene-qb4.jpeg)

### 3. 配置 DDNSTO 外网域名

1. 添加外网域名：
   - **外网域名**: `myqb112233`
   - **内网地址**: `http://路由器IP:8080`

![qBittorrent映射](../resources/scene/scene-qb2.jpeg)

2. 点击刚添加的外网域名 `https://myqb112233.ddnsto.com` 即可远程管理

![远程管理](../resources/scene/scene-qb5.jpeg)

![远程管理](../resources/scene/scene-qb3.jpeg)

---

## Transmission 远程下载

### 配置步骤

1. 安装 Transmission 并启用 WebUI
2. 记录 RPC 端口（默认 9091）
3. DDNSTO 添加外网域名：
   - **外网域名**: `mytr112233`
   - **内网地址**: `http://路由器IP:9091`

![Transmission映射](../resources/scene/scene-tm2.jpeg)

4. 点击刚添加的外网域名 `https://mytr112233.ddnsto.com` 即可远程管理

![Transmission映射](../resources/scene/scene-tm3.jpeg)

---

## 百度云远程下载

使用 BaiduPCS-Web 实现百度云远程下载：

1. 安装 BaiduPCS-Web

![百度云](../resources/scene/scene-bdy1.jpeg)

2. 记录网页端口（默认 5299）
3. DDNSTO 添加外网域名：
   - **外网域名**: `mybd112233`
   - **内网地址**: `http://路由器IP:5299`

![百度云](../resources/scene/scene-bdy2.jpeg)

4. 点击刚添加的外网域名 `https://mybd112233.ddnsto.com` 即可远程管理

![百度云](../resources/scene/scene-bdy4.jpeg)

---

## 常见问题

### Q: Aria2 显示未连接？
A: 检查：
- RPC 地址和端口是否正确
- RPC 密钥是否匹配
- Aria2 服务是否正常运行

### Q: qBittorrent 显示 Forbidden？
A: 必须在 qBittorrent 设置中**关闭 CSRF 保护**。

### Q: 下载速度慢？
A: 检查：
- 种子/链接的健康度
- NAS 所在网络的上行带宽
- DDNSTO 套餐带宽限制

### Q: 下载完成如何取回文件？
A: 建议配合 [文件管理](./file-management.md) 使用，或配合易有云同步。

---

## 下一步

- 📁 [配置文件管理](./file-management.md) —— 远程管理下载的文件
- ⚡ [设置远程开机](./remote-wol.md) —— 下载前远程唤醒 NAS
- 🖥️ [远程桌面](./remote-desktop.md) —— 远程管理下载软件
