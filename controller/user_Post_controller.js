
let userPostModel = require("../model/twitter_post_model.js")



// here we started for do ----post

async function handleTwitterPost(req, res) {

    try {
        let { tittle, description } = req.body
        let imagepath = req.file ? req.file.path :null


        if(!imagepath || !tittle || !description){
            return res.status(400).json({
                message:"all field required "
            })
        }

        let UserPost = await userPostModel.create({ tittle, description,image:imagepath })

        if (!UserPost) {
            res.status(401).json({
                message: "unable to create Post",
                status: false
            })

        }
        res.status(200).json({
            message: "your Post is ready to show",
            status: true
        })




    } catch (error) {

        res.json(error)


    }

}

async function handleDeletePost(req, res) {

    try {
        let { _id } = req.params

        let exitPost =  await userPostModel.findByIdAndDelete(_id)

        if (!exitPost) {
            res.status(404).json({
                message: "Post is not Present yet",
                status: false

            })
        }

        res.status(200).json({
            status: true,
            message: "post deleted successfully"

        })




    } catch (error) {

        res.status(200).json({
            error
        })
        process.exit(1)

    }

}

async function handleEditPost(req, res) {


try {
    
    let {_id} = req.params
    let { tittle, description } = req.body
    let imagePath  = req.file?req.file.path:null



    let existPost = await userPostModel.findByIdAndUpdate(_id,{ tittle, description,image:imagePath },{new:true})

    if(!existPost){
        res.status(404).json({
            status:false,
            message:"unable to edit post details"
        })
    }

    res.status(200).json({
        message:"you detaisl edited",
        status: true
    })

} catch (error) {
    console.error(error)
}



}


module.exports = {
    handleTwitterPost,handleDeletePost,handleEditPost
}