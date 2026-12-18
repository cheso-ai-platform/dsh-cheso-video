# Cheso Video × DeepSeek Harness

[English](README.md) | 简体中文

使用腾讯 [Cheso](https://cheso.ai) 创意平台，将脚本、产品资料和参考素材做成视频，从智能生成到团队协作，一站式搞定。

## 安装与使用

需要 DeepSeek Harness 0.2.1-rc.1 或更新版本，使用 Web profile。

```sh
dsh plugin --profile web add dsh-cheso-video
```

在「插件 → Cheso Video」里连接 Cheso 账号，然后描述你想制作的视频。打开产物卡即可预览。

## 使用示例

- **产品发布**。附上产品介绍，输入「制作一段 30 秒的上线视频，展示用户痛点、核心操作流程和主要收益」。
- **社媒短视频**。附上活动素材，输入「参考这些素材做一段 15 秒的竖屏短视频，开头突出主题，结尾加入行动号召」。
- **功能演示**。附上界面截图，输入「做一段简短的演示视频，展示如何配置这个功能并完成第一个任务」。

## 功能

- 支持创建任务、等待结果和展示成品。Cheso 提问时，DSH 会展示问题和选项，等你回答或明确跳过。
- 每个结果在回合末尾显示为产物卡，点击文件即可在右侧栏预览。
- 任务全程在 Cheso 上执行，DSH 侧只保存对话、登录授权和短期预览地址。

| 工具 | 用途 |
| --- | --- |
| `cheso_create` | 创建任务，立即返回 `task_id` |
| `cheso_wait` | 等待任务。有提问时先等用户操作，完成后返回产物卡 |
| `cheso_stop` | 停止正在运行的 Cheso 任务 |
| `cheso_project_files` | 按项目 ID 或完整项目链接查询已有项目的文件 |
| `cheso_login` / `cheso_login_wait` | 显示授权卡，然后检查登录状态 |
| `cheso_whoami` | 查看已登录账号和积分 |
| `cheso_logout` | 清除当前站点的授权，并请求 Cheso 撤销 |
