# Skill 查询功能使用指南

我已经为你配置好了专门的 Skill 查询和每日自动化汇总功能。

## 1. 每日 GitHub Skill 热门榜单 (自动化)
- **频率**：每天早上 8:00 (北京时间)。
- **内容**：过去 24 小时全球 GitHub 上排名最高的 10 个 AI Skill/Agent 项目。
- **形式**：我会直接在这个对话中为你列出 Top 10 列表，包含名称、简介和链接。
- **任务 ID**：`cron-1777452713599-pesldimc`

## 2. 专项 Skill 查询工具
如果你想主动查找某个领域的 Skill，可以使用我为你准备的脚本或直接通过指令。

### 方法 A：通过指令 (推荐)
直接对我说：
> "帮我找一下关于 [关键词] 的 skill"

我会同时检索：
- **Accio 官方库** (Internal Catalog)
- **Open Agent Skills** (skills.sh)
- **ClawHub** (社区驱动)
- **SkillsMP** (28万+ 语义搜索库)
- **GitHub Trending** (实时热度)

### 方法 B：运行本地脚本
我在项目根目录下为你创建了一个 `skill_search.py` 脚本，你可以通过终端运行：
```bash
python3 skill_search.py [关键词]
```

## 3. 后续操作
- **安装 Skill**：如果你看中了某个 Skill，只需告诉我，我会自动为你下载并配置到你的 Agent 目录中。
- **修改计划**：如果想更改每日汇总的时间，随时告诉我。
