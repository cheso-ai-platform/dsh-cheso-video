# Cheso Video × DeepSeek Harness

English | [简体中文](README.zh.md)

Turn scripts, product briefs, and reference materials into videos with [Cheso](https://cheso.ai). Preview the result in DeepSeek Harness and continue editing in Cheso.

## Installation and usage

Requires DeepSeek Harness 0.2.1-rc.1 or later with the Web profile.

```sh
dsh plugin --profile web add dsh-cheso-video
```

Open **Plugins → Cheso Video**, connect your Cheso account, and ask Cheso to create a video. Open the artifact card to preview the result.

## Example prompts

- **Product launch**. Attach a product brief and ask “Create a 30-second launch video showing the problem, the core workflow, and the main benefit.”
- **Social video**. Attach campaign images and ask “Turn these references into a 15-second vertical video with a clear opening and a call to action.”
- **Feature walkthrough**. Attach screenshots and ask “Make a short walkthrough showing how to set up the feature and complete its first task.”

## Features

- Create tasks, wait for results, and view finished files. When Cheso asks a question, DSH shows the question and options and waits for you to answer or skip it.
- Results appear in an artifact card at the end of the turn. Click a file to preview it in the right sidebar.
- Tasks run entirely on Cheso. DSH stores only the conversation, sign-in authorization, and short-lived preview URLs.

| Tool | Purpose |
| --- | --- |
| `cheso_create` | Create a task and immediately return its `task_id` |
| `cheso_wait` | Wait for a task, pause for your response when Cheso asks a question, and return a card linking to the finished files |
| `cheso_stop` | Stop a running Cheso task |
| `cheso_project_files` | List files in an existing project by project ID or full project URL |
| `cheso_login` / `cheso_login_wait` | Show the authorization card, then check sign-in status |
| `cheso_whoami` | Show the signed-in account and credit balance |
| `cheso_logout` | Clear authorization for the current site and ask Cheso to revoke it |
