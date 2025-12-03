let express = require("express");
let router = express.Router()
let fourData = require("../mock/four.json")

// 回调函数（请求，响应）
router.get("/data",(reg,res)=>{
    res.send({msg:"我是four的路由地址",chartFour:fourData})
})

module.exports = router;