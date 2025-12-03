# ECharts 可视化大屏

## _基于 Vue 3 和 ECharts 的数据可视化平台_

![Vue3](https://img.shields.io/badge/Vue.js-3-4FC08D?style=for-the-badge&logo=vue.js) ![ECharts](https://img.shields.io/badge/ECharts-5-red?style=for-the-badge&logo=apache-echarts) ![Node.js](https://img.shields.io/badge/Node.js-16-339933?style=for-the-badge&logo=node.js)

-   **实时数据**：通过后端接口动态获取数据并渲染图表。
-   **响应式布局**：基于 `rem` 和 `flexible.js` 实现，完美适配不同尺寸的屏幕。
-   **图表**：集成多种 ECharts 图表，包括地图、柱状图、饼图等。
   
## 功能特性

-   **动态渲染**：所有图表数据均通过 Axios 从后端 API 异步请求。
-   **模块化图表**：将每个 ECharts 图表封装成独立的 Vue 组件，易于维护和复用。
-   **模拟数据接口**：后端使用 Express 搭建了数据模拟接口，无需真实数据库即可运行。

## 技术栈

-   **前端**
    -   [Vue.js 3] - 渐进式 JavaScript 框架。
    -   [Vue Router 4] - 为 Vue.js 提供路由功能。
    -   [ECharts 5] - 可视化图表库。
    -   [Axios] - 基于 promise 的 HTTP 库。
    -   [Less] -  CSS 预处理器。
    -   [lib-flexible] - 用于移动端适配的 `rem` 解决方案。
-   **后端**
    -   [Node.js] - 事件驱动的 I/O 服务端 JavaScript 环境。
    -   [Express] -  Node.js Web 应用框架。
-   **构建工具**
    -   [Vue CLI] - Vue.js 开发的标准工具，可换成vite。

## 启动

需要 [Node.js](https://nodejs.org/) v14+ 环境。

#### 启动后端服务

后端服务提供了所有图表所需的 JSON 数据。

```sh
cd server
npm install
node index.js
```

成功启动后，后端服务将运行在 `http://localhost:8888`。

#### 启动前端应用

```sh
cd myapp
npm install
npm run serve
```
成功启动后，在浏览器中打开 `http://localhost:8080` 即可查看。

[//]: # (参考链接)
[vue.js 3]: https://v3.vuejs.org/
[vue router 4]: https://router.vuejs.org/
[echarts 5]: https://echarts.apache.org/
[axios]: https://axios-http.com/
[less]: https://lesscss.org/
[lib-flexible]: https://github.com/amfe/lib-flexible
[node.js]: http://nodejs.org
[express]: http://expressjs.com
[vue cli]: https://cli.vuejs.org/

最后项目学习路径为，感谢： https://www.bilibili.com/video/BV14u411D7qK/?spm_id_from=333.1387.favlist.content.click