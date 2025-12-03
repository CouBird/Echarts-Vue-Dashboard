let express = require("express");
let router = express.Router()
let mapData = require("../mock/china.json")

// 回调函数（请求，响应）
router.get("/data",(reg,res)=>{
    res.send({msg:"我是地图的路由地址",chinaData:mapData})
})

module.exports = router;