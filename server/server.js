
let  express   = require("express")
let connectDb  = require("../config/user_connectdb.js")


let routes = require("../routes/user_routes.js")

require("dotenv").config()
let app =  express()
let PORT = process.env.PORT


connectDb(process.env.DB_CONNECT_URL)



app.use(express.json());

app.use(express.urlencoded({extended:true}))

app.use('/',routes)

app.use('/twitter',routes)





app.listen(PORT,(err)=>{
    if(err) console.log(err)
    console.log(`server is running on ${PORT}`)    
})