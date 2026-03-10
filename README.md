# Giphy 瀑布流探索

> 一个基于 React 的 GIF 应用，调用 Giphy API 实现 Trending 瀑布流和 GIF 搜索。  
> **[在线 Demo](https://gif-waterfall-webpage-pi.vercel.app/)**

## ✨ 核心功能

- **瀑布流无限滚动**：滚动到底部自动加载更多 GIF，采用 Intersection Observer 实现，性能高效。
- **响应式列数**：根据窗口宽度动态调整列数（1-5 列），适配手机、平板和桌面。
- **图片详情页**：两阶段加载，先展示元数据，同时后台下载原图，避免长时间白屏。
- **搜索与建议**：支持关键词搜索，并提供相关标签建议（基于 Giphy API）。
- **自定义弹出层**：封装通用 PopComponent，支持悬停/点击触发、Portal 渲染，用于显示用户信息、图片详情等。

## 🛠️ 技术栈

- **前端框架**：React 19 + React Router 7
- **构建工具**：Vite
- **语言**：JavaScript
- **样式**：CSS
- **部署**：Vercel

## 🚀 本地运行

1. 克隆项目：`git clone https://github.com/你的用户名/你的仓库.git`
2. 安装依赖：`npm install`
3. 在根目录创建 `.env` 文件，添加：`VITE_API_KEY=你的GiphyAPI密钥`
4. 启动开发服务器：`npm run dev`
5. 访问 `http://localhost:5173`

## 🌟 技术亮点

- **请求竞态控制**：自定义`useRegistedFetch` Hook，高阶函数。可以记录当前的fetch任务并提供终止方法。返回promise可供后续链式调用。有效解决并发和react状态同步问题。
- **健壮性和完善的错误处理**： 通过try-catch和乐观路径，几乎能够处理任何后端数据，在接口非预期情况下也能提供正常的显示画面。
- **代码解耦可读性高拓展性强**：通过data，visual，content三类变量设计。自定义hook与组件函数配套，为组件提供统一的模式。react函数与js函数分离，实现了代码的解耦、易读、可拓展。
- **设计函数以及响应式布局**：设计独特的数学函数计算margin，解决媒体查询发生的断点渲染。在react内部读取dom元素宽度来自动控制瀑布流列数。
- **高阶组件提供通用性和透明度**：popup高阶组件使用clone方法在dom树中透明，对布局无影响。同时内部封装,控制反转能够向外提供抽象可拓展的使用。
  
## 📸 截图 / 演示

| 瀑布流滚动 | 搜索与建议 |
|:---:|:---:|
| ![trending](screenshots/demo1.gif) | ![search](screenshots/demo2.gif) |

| 响应式布局 | 图片详情 |
|:---:|:---:|
| ![responsive](screenshots/demo3.gif) | ![detail](screenshots/demo4.gif) |

## 📝 待办与优化方向

- [ ] 进行新一轮代码重构，运用函数式思想提供更高的解耦与拓展性，完善异步情况的通用代码框架。


















