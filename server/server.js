
let  express   = require("express")
let connectDb  = require("../config/user_connectdb.js")

require("dotenv").config()
let app =  express()
let PORT = process.env.PORT


connectDb(process.env.DB_CONNECT_URL)









app.listen(PORT,(err)=>{
    if(err) console.log(err)
    console.log(`server is running on ${PORT}`)    
})