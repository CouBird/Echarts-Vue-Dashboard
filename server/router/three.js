let express = require("express");
let router = express.Router()
let threeData = require("../mock/three.json")

// 回调函数（请求，响应）
router.get("/data",(reg,res)=>{
    res.send({msg:"我是three的路由地址",chartThree:threeData})
})

module.exports = router;