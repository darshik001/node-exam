let userModel = require('../model/user.model')
let jwt = require('jsonwebtoken')


exports.verifytoken = async(req,res,next)=>{
     let authoration = req.header.authoration
   if(!authoration){
    return res.json({message:'Unauthoration'})
   }

   let token = authoration.split(" ")[1]
   let decode = jwt.verify(token,'devlop')
   let user = await userModel.findById(decode.userId)

    if(!user){
            return res.json({message:'user not found or deactivated'})

    } else{
          req.user = user
          next()
    }
      
}