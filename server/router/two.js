let express = require("express");
let router = express.Router()
let twoData = require("../mock/two.json")

// 回调函数（请求，响应）
router.get("/data",(reg,res)=>{
    res.send({msg:"我是two的路由地址",chartTwo:twoData})
})

module.exports = router;