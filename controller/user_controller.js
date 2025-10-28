let user_model = require("../model/user_model.js")

let userPostModel = require("../model/twitter_post_model.js")



async function handleGetAllTwit(req, res) {

    try {

        let allTwit = user_model.find({})

        if (!allTwit || allTwit.length == 0) {
            res.status(500).json({
                message: "no twit aviable",
                status: false
            })
        }

        res.status(200).json({
            message: "all twit are presented",
            status: true,
            allTwit
        })





    } catch (error) {

    }


}



async function handleGetCreated(req, res) {

    try {



        let { username, email, password } = req.body

        let existingUser = await user_model.findOne({ username })


        if (existingUser) {
            return res.status(401).json({
                message: "user already exist",
                status: true
            })
        }

        let UserCreated = await user_model.create({ username, email, password })

        if (UserCreated) {
            res.status(201).json({
                status: true,
                message: "user created",
                UserCreated
            })
        }

        else {
            res.status(401).json({
                status: false,
                message: "unable to create user"
            })
        }

    } catch (error) {

        console.error(error)


    }

}



async function handleLoginCheck(req, res) {

    try {



        let { email, password } = req.body

        let existingUser = await user_model.findOne({ email, password })


        if (existingUser) {
            return res.status(201).json({
                message: "user  exist",
                status: true,
                existingUser
            })
        }

        else {
            res.status(401).json({
                status: false,
                message: "unable to login user"
            })
        }

    } catch (error) {

        console.error(error)


    }

}


async function handleLogout(req, res) {

    try {



        let { _id } = req.params

        let existingUser = await user_model.findOneAndDelete({ _id })


        if (existingUser) {
            return res.status(201).json({
                message: "user delete",
                status: true,

            })
        }

        else {
            res.status(401).json({
                status: false,
                message: "unable to delete  user"
            })
        }

    } catch (error) {

        console.error(error)


    }

}

async function handleUpdatePassword(req, res) {

    try {





        let { email } = req.body

        let existingUser = await user_model.findOneAndUpdate({ email })


        if (existingUser) {
            return res.status(201).json({
                message: "password changed",
                status: true,
                password: existingUser.password

            })
        }

        else {
            res.status(401).json({
                status: false,
                message: "unable to forget password"
            })
        }

    } catch (error) {

        console.error(error)


    }

}



// here we started for do ----post



async function handleTwitterPost(req, res) {

    try {
        let { tittle, description } = req.body

        let UserPost = userPostModel.create({ tittle, description })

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

        let exitPost = userPostModel.findByIdAndDelete({ _id })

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
    
    
    let { tittle, description } = req.body

    let existPost = userPostModel.findByIdAndUpdate({ tittle, description })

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


module.exports = { handleGetAllTwit, handleGetCreated, handleLoginCheck, handleLogout, handleUpdatePassword, handleTwitterPost, handleDeletePost, handleEditPost }