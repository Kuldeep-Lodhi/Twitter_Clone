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
    },
    image:{
        type:String,
        required:true
    }
},{timestamps:true})


let userPostModel = mongoose.model("userpost",userPostSchema)



module.exports = userPostModel