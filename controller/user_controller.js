let user_model = require("../model/user_model.js")




async function handleGetAllTwit(req, res) {

    try {

        let allTwit =  await user_model.find({})

        if (!allTwit || allTwit.length === 0) {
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





        let {email,newpassword} = req.body
        
         if(!email || !newpassword){
           return res.status(400).json({
                message:"all field are required",
                status:false
            })
        }

       

        let existingUser = await user_model.findOneAndUpdate({email},{password:newpassword},{new:true})


        if (existingUser) {
            return res.status(201).json({
                message: "password changed",
                status: true,
                email:existingUser.email,
                password:existingUser.password
                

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
        return res.status(400).json({
           error:error.message
        })


    }

}








module.exports = { handleGetAllTwit, handleGetCreated, handleLoginCheck, handleLogout, handleUpdatePassword }