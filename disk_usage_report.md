# 电脑磁盘空间分析报告 (2026-05-07)

## 总体概况
- **总容量**: 228 GiB
- **已用**: 177 GiB (约 88%)
- **剩余**: 25 GiB

## 主要占用来源
经过扫描，以下目录占用了大部分磁盘空间：

1. **虚拟机 (Parallels Desktop)**: **74 GB**
   - 路径: `~/Library/Group Containers/4C6364ACXT.com.parallels.desktop.appstore`
   - *建议*: 这是虚拟机文件，如需清理请在 Parallels 软件内删除不需要的虚拟机镜像。

2. **微信 (WeChat)**: **13 GB**
   - 路径: `~/Library/Containers/com.tencent.xinWeChat`
   - *建议*: 包含聊天记录和缓存。建议在微信设置中进行“存储空间”清理。

3. **WPS Office**: **12 GB**
   - 路径: `~/Library/Containers/com.kingsoft.wpsoffice.mac`
   - *建议*: 主要是临时文件和缓存。

4. **飞书 (Feishu)**: **3.7 GB**
   - 路径: `~/Library/Containers/com.bytedance.macos.feishu`

5. **下载文件夹**: **1.0 GB**
   - 路径: `~/Downloads`

## 可清理的缓存建议
以下部分可以安全清理，预计释放 **1.1 GB** 左右空间：

- **用户缓存 (`~/Library/Caches`)**: 约 535 MB
- **npm 缓存 (`~/.npm`)**: 约 541 MB
- **日志文件 (`~/Library/Logs`)**: 约 92 MB

## 手动清理命令 (请谨慎使用)
如果您确认要清理这些标准缓存，可以在终端运行以下命令：

```bash
# 清理用户缓存
rm -rf ~/Library/Caches/*

# 清理 npm 缓存
npm cache clean --force

# 清理系统日志 (部分需要 sudo)
rm -rf ~/Library/Logs/*
```
