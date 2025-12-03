let express = require("express");
let router = express.Router()
let oneData = require("../mock/one.json")

// 回调函数（请求，响应）
router.get("/data",(reg,res)=>{
    res.send({msg:"我是one的路由地址",chartData:oneData})
})

module.exports = router;