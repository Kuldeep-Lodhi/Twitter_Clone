let express = require("express")
let {handleGetAllTwit,handleGetCreated,handleLoginCheck,handleLogout,handleUpdatePassword}  = require("../controller/user_controller.js")

let routes = express.Router()




routes.get('/visitor/all',handleGetAllTwit)

routes.post('/visitor/created',handleGetCreated)

routes.post('/visitor/login',handleLoginCheck)

routes.delete('/visitor/logout/:_id',handleLogout)


routes.put('/visitor/update',handleUpdatePassword)





module.exports = routes