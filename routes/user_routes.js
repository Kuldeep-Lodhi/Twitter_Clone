let express = require("express")
let {handleGetAllTwit,handleGetCreated,handleLoginCheck,handleLogout,handleUpdatePassword,handleTwitterPost,handleDeletePost}  = require("../controller/user_controller.js")

let routes = express.Router()



// here these only for login
routes.get('/visitor/all',handleGetAllTwit)

routes.post('/visitor/created',handleGetCreated)

routes.post('/visitor/login',handleLoginCheck)

routes.delete('/visitor/logout/:_id',handleLogout)


routes.put('/visitor/update',handleUpdatePassword)



// here these are those who want to do twit


routes.post("/postTwit/post",handleTwitterPost)

routes.post("/postTwit/delete/:_id",handleDeletePost)




module.exports = routes