# V6 本地接管交接包 — 用 Google Flow / Veo 3.1 积分升级两段官网实片

本目录已把云端完成的全部前期工作打包完毕，本地 Agent 只需 **`git pull` → 用本地登录的 Google AI 积分生 2 段 MP4 → 压制替换 `assets_v6/` → 验收上线**。

## 一、已就绪资产清单（`earth-online-showcase`）
- **官网主页面（已上线，无需重构）**：`cinema_02_twovideo.html`
- **私人工作台**：`studio.html`
- **两段 1:1 实机直录原动作视频（无 UI，供对照或 Seedance 2.5 V2V 备选）**：
  - `assets_v6/everest_bridge_raw.mp4`（6.58s, 1280×720, 385 KB）
  - `assets_v6/skjervoy_orcas_raw.mp4`（5.58s, 1280×720, 2.7 MB）
- **4 张 1:1 匹配真实 Demo 首尾帧的 8K 电影级关键帧（专供 Veo 3.1 `Frames to Video`）**：
  - 珠峰起点：`v6_veo_handoff/01_everest_start_8k.jpg`
  - 珠峰终点：`v6_veo_handoff/02_everest_end_8k.jpg`（同款雾蓝头盔/红羽绒服/背包/梯位已锁定一致）
  - 虎鲸起点：`v6_veo_handoff/03_orca_start_8k.jpg`
  - 虎鲸终点：`v6_veo_handoff/04_orca_end_8k.jpg`
- **当前在线预览（腾讯云 CloudBase CDN）**：
  - https://mocklife-qa-d5gt4yuqlfc092307-1308600480.tcloudbaseapp.com/showcase/cinema_02_twovideo.html

---

## 二、Veo 3.1 `Frames to Video` 提示词（打开 `https://labs.google/fx/tools/flow/`）

### 片 1：珠峰昆布冰裂缝（Start = `01_everest_start_8k.jpg`，End = `02_everest_end_8k.jpg`）
- 参数建议：16:9 横屏 · 约 6–8 秒 · 最高可选画质（注意核实当前 Flow 账号里可用的 Veo 3.1 模型版本与积分消耗）
- Prompt：
```text
ARRI Alexa 70mm Himalayan documentary shot. Locked elevated camera with a very gentle slow push-in. Keep the exact crevasse chasm, snow pickets, weathered aluminum ladder, and the same mountaineer wearing the matte sky-blue helmet, dark ski goggles, crimson frost-dusted Gore-Tex down suit, olive-charcoal canvas backpack, and yellow boots with steel crampons. He carefully shifts his weight and takes measured, heavy steps forward from right to left across the aluminum ladder rungs, gloved hands gripping the taut white guide ropes securely as they flex naturally under tension. Cold morning sunlight casts a crisp moving blue shadow across granular snow; subtle wind-driven spindrift and frost mist drift past the crevasse lip. Natural ambient wind and distant crampon-on-aluminum sound. Zero text, zero watermark, zero UI.
```

### 片 2：挪威斯凯沃伊虎鲸峡湾（Start = `03_orca_start_8k.jpg`，End = `04_orca_end_8k.jpg`）
- 参数建议：16:9 横屏 · 约 6–8 秒 · 最高可选画质
- Prompt：
```text
BBC Blue Planet II 8K underwater cinematography in a winter Norwegian Arctic fjord. Smooth natural swimming camera motion. The foreground wild orca with glistening wet skin and delicate caustic ripples turns powerfully and glides down-right across the lower frame while thousands of chrome-silver Atlantic herring swirl cohesively in a shimmering defensive baitball; the mother tail and juvenile calf cruise gracefully out through the upper-right polar Snell's window surface. Volumetric Nordic sapphire sunbeams sway subtly overhead, delicate rising micro-bubbles and marine snow bokeh drift through the water column. Zero text, zero watermark, zero UI.
```

*(备选：若你想逐帧锁定中间每一步动作，也可把 `assets_v6/*_raw.mp4` 丢进即梦 Seedance 2.5 全能参考做 V2V。)*

---

## 三、拿到 2 段 MP4 后的压制替换与上线步骤
1. 把下载的 2 段视频存为临时文件，用 `ffmpeg` 转成轻量 faststart 24fps H.264 静音循环片并更新海报：
```bash
ffmpeg -y -i everest_veo.mp4 -vf "scale=1280:720:flags=lanczos,fps=24,format=yuv420p" -c:v libx264 -preset medium -crf 21 -movflags +faststart -an assets_v6/everest_bridge_cinema.mp4
ffmpeg -y -i orcas_veo.mp4   -vf "scale=1280:720:flags=lanczos,fps=24,format=yuv420p" -c:v libx264 -preset medium -crf 21 -movflags +faststart -an assets_v6/skjervoy_orcas_cinema.mp4
ffmpeg -y -ss 2.5 -i assets_v6/everest_bridge_cinema.mp4 -frames:v 1 -c:v libwebp -quality 90 assets_v6/everest_bridge_poster.webp
ffmpeg -y -ss 2.8 -i assets_v6/skjervoy_orcas_cinema.mp4 -frames:v 1 -c:v libwebp -quality 90 assets_v6/skjervoy_orcas_poster.webp
```
2. 按实际时长同步更新 `cinema_02_twovideo.html` 里的 `FILMS[0].dur` 与 `FILMS[1].dur`（毫秒）。
3. 本地用浏览器/Playwright 验证桌面 `1440×900` 与手机 `390×844` 播放无裁切、无报错。
4. `git push origin main` 到 `lijinchen-0116/earth-online-showcase`；如需同步更新国内腾讯云 CloudBase CDN，用环境变量 `TCB_SECRET_ID` / `TCB_SECRET_KEY` 将变更文件 PUT 到桶 `453a-static-mocklife-qa-d5gt4yuqlfc092307-1308600480`（`cos.ap-singapore.myqcloud.com`）的 `/showcase/` 前缀下（注意 `.mp4` 设 `Content-Type: video/mp4`，COS V5 签名里 `content-type` 值使用 `urllib.parse.quote(ctype, safe='')` 保持大写 `%2F`）。
5. 注意：`MockLife` 主仓库保持 git 干净，不需要修改。
