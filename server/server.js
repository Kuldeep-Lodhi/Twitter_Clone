
let  express   = require("express")

require("dotenv").config()
let app =  express()
let PORT = process.env.PORT

app.listen(PORT,(err)=>{
    if(err) console.log(err)
    console.log(`server is running on ${PORT}`)    
})