# Claude 背景主題｜螢火蟲草原＋奶茶色溫哥華清晨

幫 Claude Code（Claude 桌面版的 Code 分頁，或終端機版）換上會動的背景：

- **奶茶色溫哥華清晨**（預設）：莫蘭迪奶茶色水彩風景，有蒸汽鐘、史丹利公園、科學世界，楓葉慢慢飄。中間有一層霧，字是深咖啡色，看得很清楚。
- **黃昏草原螢火蟲**：深紫色黃昏草原，螢火蟲慢慢飄。

對話用得越多（上下文用量越高），楓葉和螢火蟲就越多，一眼就知道這個對話快滿了。

![預覽](preview.png)

## 安裝（兩行）

在 Claude Code 的輸入框依序輸入：

```
/plugin marketplace add iroowu/claude-cozy-backdrops
```

```
/plugin install cozy-backdrops@cozy-backdrops
```

或在終端機：

```bash
claude plugin marketplace add iroowu/claude-cozy-backdrops
```

```bash
claude plugin install cozy-backdrops@cozy-backdrops
```

裝好後開一個新對話就會看到背景（已開著的對話輸入 `/reload-plugins`）。

## 切換背景

| 指令 | 背景 |
|---|---|
| `/milksoft` | 奶茶色溫哥華，霧 72%，風景較明顯（預設） |
| `/milktea` | 奶茶色溫哥華，霧 85%，字最清楚 |
| `/meadow` | 黃昏草原螢火蟲 |

選過的會記住，下次開對話照用。

## 想做自己的背景？

把下面這段貼給 Claude，換成你想要的畫面就好：

```
用 plugin-authoring 做一個主題 mod：（你想要的畫面，例如：櫻花樹下的京都小巷），花瓣慢慢飄，App 顏色配合背景，字要清楚、不要加框；對話用量越多，花瓣越多。
```

## 移除

```bash
claude plugin uninstall cozy-backdrops
```

## 需要什麼

- 支援外掛（mod）的新版 Claude Code（2026 年 11 月以後的版本）。
- 背景只在 Claude Code 裡出現，不影響 claude.ai 網頁的一般對話。

背景圖是 AI 畫的水彩參考圖再描成向量，可以自由使用與修改（MIT）。
