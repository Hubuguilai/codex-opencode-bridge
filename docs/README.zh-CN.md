# 把 OpenCode 的免费模型接进 Codex

中转方案已经写好，可以在 Codex 里选 OpenCode 的模型，文件操作仍由 Codex 执行。
桥接在本机运行，保留原来的模型和登录。

**2026 年 12 月 21 日实测** · 登录后逐一试了 10 款零价聊天模型，这次都没能返回文字。
准备新装的话，建议等有模型跑通再装。[查看逐款结果](free-models.md)

[English](../README.md) · [安装操作手册](agent-install.md)

![OpenCode 模型接进 Codex：概念示意图](assets/readme-cover.png)

*图里的 Big Pickle 是一个例子，其他候选模型见下表。*

## 目前 OpenCode 目录里有哪些免费模型？

| 安装情况 | 文字输入和输出均为零价的模型 |
| --- | --- |
| 已有配置 | Big Pickle（默认）、MiMo V2.6 Flash（实验） |
| 未加入安装选项 | DeepSeek V4.1 Flash 1214、Iceman、Nemotron 3.5 Super VL、Nemotron 3.5 Lightning、Hy4 Flash、SubQ Savant 1.4、Muse Ember 1.1、Flint 1.1 |

分别用官方 OpenCode 2.0.18 和 2.6.6 测了这 10 款，都在文字阶段失败，没进入文件任务。
本轮没有收到上游 HTTP 429，单凭连接错误无法判断账号还剩多少额度。

[准确 ID 和目录变化](free-models.md) ·
[登录后逐款实测记录](receipts/free-models-live-20261221.json) ·
[故障诊断](troubleshooting.md)

## 第一步：让 Codex 帮你装

需要已经安装 Codex，并且有一个能正常使用的模型来执行安装。
这条安装路径适用于 **macOS Apple Silicon**。

新建一个**本地对话**，选择任意项目文件夹，空文件夹也可以。
把下面整段复制给 Codex：

```text
请帮我在这台 Mac 的 Codex 中安装并配置 codex-opencode-bridge：
https://github.com/Hubuguilai/codex-opencode-bridge
请下载仓库 main 分支，先阅读 README 和 docs/agent-install.md，再实际完成安装，
不要只给我操作步骤。我没有提前下载项目或准备运行环境，请你检查并准备所需依赖。
默认安装 Big Pickle，并验证所选模型；选择其他模型前先检查 docs/free-models.md。
请使用项目提供的统一安装入口，保留已有 GPT、其他模型、登录和配置。
我授权运行所选模型的必要验证；不要替我购买订阅、充值或开启付费后备。
需要我登录 OpenCode 或完成系统授权时，一次告诉我一个具体操作；API Key 只在
本地登录窗口输入，不要让我发进聊天。完成后报告测试结果，并告诉我重开 Codex 后
应该选择哪个模型。若失败，请诊断并修复可逆问题，明确仍需我处理的事项。
```

安装器默认检查 Big Pickle。若验证失败，先看返回的错误，无需反复重装或购买 Go。

如果遇到登录或 Apple 开发工具安装提示，完成那个操作后回到同一对话，让它继续。

![默认安装流程：复制 README 的 prompt，检查通过后重开 Codex，再选 Big Pickle](assets/readme-install-flow.png)

*图中展示默认的 Big Pickle 路线；如果安装的是其他模型，重开后选择对应模型即可。*

## 第二步：重开 Codex，选模型试一下

等 Codex 报告测试通过后，**完全退出 Codex，再重新打开**。
在输入框旁的模型菜单里选择已安装的模型。默认安装对应的名称是：

**Big Pickle (OpenCode Native Bridge)**

先在空文件夹里新建对话，发一句：

```text
在当前文件夹创建 hello.txt，写入 hello，再读取文件确认内容。
```

这一步检查的是能否调用文件工具，只回一句话还不够。
通过后，再拿自己项目里的小任务试试：解释一个脚本、改一个函数，或者修复一个报错。

## 目前实际测过什么？

9 月份在隔离环境中，Big Pickle 曾完成文字和文件任务。
[12 月的复测](free-models.md)未能复现。安装器继续使用 2.0.18，等新版通过这两项检查后再升级。

另一台 Mac 或新的 macOS 用户账号，从首次安装到重开后观察模型菜单，还没有完成独立验收。
当前版本是实验性预发布版 **0.2.0-rc.2**。

[实测记录](onboarding-verification.md) · [已验证范围与已知限制](public-release.md)

## 常见问题和恢复

<details>
<summary>免费模型需要账号或 API Key 吗？</summary>

登录要求、免费供应、地区和限额由 OpenCode 决定。登录成功后还需验证所选模型能否实际回答。

这里接入的是 OpenCode 模型，不会增加原来 GPT 的订阅额度，也不提供共享账号或 Key。

如果所选模型需要认证，Codex 会给你本地登录入口。
Key 只在那个入口输入，不要发进聊天。
默认安装路径不要求你购买 Go、充值或开启付费后备。

[需要登录时，查看账号和 Key 的操作步骤](opencode-access.md)

</details>

<details>
<summary>能看图吗？能接 OpenCode 里的其他模型吗？</summary>

Big Pickle 用于文字、代码和文件任务，不支持看图。

历史的 Muse Spark 1.3 Contributor Free 配置支持图片传递，但该免费 ID 已不在
12 月 21 日的 API 目录中，不再建议新安装时选择。已有安装需要先重新确认访问权限，
不要自动替换为收费的 Muse 模型。

Big Pickle 是默认安装路线；MiMo V2.6 Flash Free 有实验性的文字／工具配置。
其他当前候选需要先补配置并验证。名字里有 VL 不会自动启用桥接的图片能力。
不支持原生音频、视频或 PDF 输入。Intel Mac 尚未实测；Windows/Linux 暂不提供
这条桌面安装路径。

[模型能力与证据](advanced.zh-CN.md#模型能力与证据)

</details>

<details>
<summary>没装好，或者菜单里有模型但任务失败了</summary>

回到安装时的 Codex 对话，复制这段：

```text
请诊断我的 codex-opencode-bridge 安装。先查找之前的项目目录和安装记录，阅读其中
的 docs/agent-install.md 和 docs/troubleshooting.md。不要覆盖配置或重装一遍碰运气。
检查 status、后台服务、模型菜单注册以及实际失败的模型；区分仓库下载失败、缺依赖、
OpenCode 登录、地区/模型权限、429 限流、图片不支持和流中断。
不要输出 Key、认证文件或原始私有对话。只用项目维护的恢复方式处理可逆故障。
告诉我出了什么问题、修复并验证了什么，以及现在只需要我完成的一个操作。
```

模型菜单出现、后台服务在运行，都不能代替实际任务检查。
按失败信息诊断，避免反复重装。

</details>

<details>
<summary>以后怎么升级或卸载？</summary>

继续在安装时的 Codex 对话里说“检查桥接是否正常”“升级并验证”，
或者“卸载桥接，保留我的其他模型和登录”。
具体操作由它按[安装操作手册](agent-install.md)完成。

</details>

用得上就点个 star。遇到问题可以[提个 issue](https://github.com/Hubuguilai/codex-opencode-bridge/issues)，
写清模型名和去掉隐私信息的报错，不要贴 Key 或私人对话记录。
