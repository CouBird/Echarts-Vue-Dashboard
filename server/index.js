// 合并和创建http服务
let express = require("express");
let app=express();
// 设置跨域
 app.use(function(req,res,next){
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Content-Type,Content-Length, Authorization, Accept, X-Requested-With , yourHeaderFeild');
    res.header('Access-Control-Allow-Methods', 'PUT, POST, GET, DELETE,OPTIONS');
    // 千万不要网%%￥￥￥###
    // 千万不要网
    // 千万不要网
    next();
 })

// 引用路由文件
let chartOne=require("./router/one");
let chartTwo=require("./router/two");
let chartThree=require("./router/three");
let chartFour=require("./router/four");
let chartMap=require("./router/map");

// 使用中间件来配置路由
// 根据url不同的参数，获取不同的路由文件，
// 根据地址，分配不同的路由内容
app.use("/one",chartOne) //如果/one，则使用ChartOne
app.use("/two",chartTwo)
app.use("/three",chartThree)
app.use("/Four",chartFour)
app.use("/china",chartMap)

// 监听
app.listen(8888)
