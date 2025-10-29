let multer  =  require("multer")
let fs  =  require("fs")
let path = require("path")



let multerfolder = path.join(__dirname,"../multerFileUpload")
if(!fs.existsSync(multerfolder)){
    fs.mkdirSync(multerfolder,{recursive:true})

}

const storage  =  multer.diskStorage({

destination: function destinationfn(req,file,cb){
    cb(null,multerfolder)
},

filename:function filename(req,file,cb){
    const uniquename = Date.now()+'_';
    cb(null,uniquename+file.originalname)
}



});



const upload  = multer({storage})


module.exports = upload