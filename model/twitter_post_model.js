let mongoose = require("mongoose")


let userPostSchema = new mongoose.Schema({
    tittle :{
        type:String,
        required:true

    },
    description:{
        type:String,
        required:true,
        trim:true
    }
})


let userPostModel = mongoose.model("userpost",userPostSchema)



module.exports = userPostModel