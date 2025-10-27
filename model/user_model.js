let mongoose = require("mongoose")

let user_Schema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        trim:true
    },
    role:{
        type:String,
        enum:["visitor","admin"],
        default:"visitor",
        required:true
    }

},{timestamps:true})

let user_model = mongoose.model("user",user_Schema)

module.exports = user_model

