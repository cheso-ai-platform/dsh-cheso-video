## 本地预览

Cheso Video 插件只包含一个 Cheso Design 组件。账号面板、工具和产物预览由 Design 提供。

将两个仓库放在相邻目录后，先构建并监听 Design 源码，并把它链接到 Web profile。

```sh
cd ../dsh-cheso-design
npm run build
dsh plugin --profile web add "link:$PWD"
npm run watch
```

另开一个终端，进入 `dsh-cheso-video` 仓库并执行以下命令。

```sh
npm install --no-save --package-lock=false ../dsh-cheso-design
dsh plugin --profile web add "link:$PWD"
npm test
```
