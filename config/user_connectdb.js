
let mongoose = require("mongoose")

async function connectDb(url){

   try {

     
    await mongoose.connect(url)
    console.log("data base is connected successfully")

    
   } catch (error) {
    
    console.error(error)
    process.exit(1)
   }

}

module.exports = connectDb