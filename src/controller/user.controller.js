const userModel= require("../model/user.model")
const path = require('path')
const fs = require('fs')

exports.UpdateUser = async(req,res)=>{
    try {
        let id = req.param.id 
        let user = await userModel.findById(id)
        let profileImage = user.profileImage

        if(req.file){
            if(profileImage !== ""){
                let deletepath = path.join(__dirname,"..",profileImage)
                await fs.unlinkSync(deletepath)
            }

            profileImage = `/uploads/${req.file.filename}`
        }

          user = await userModel.findByIdAndUpdate(id,{
            ...req.body,
            profileImage:profileImage,
          },
          {new:true}
        )

        return res.json({message:'user update successfully',user})
    } catch (error) {
        console.log(error)
        return res.json({message:'server error'})
    }
}


exports.DeleteUser = async(req,res)=>{
    try {
        let id  = req.param.id
           let user = await userModel.findByIdAndUpdate(id,{isDelete:true},{new:true})
           return res.json({message:'user Deleted Successfully',user})
    } catch (error) {
        console.log(error)
        return res.json({message:"server error"})
    }
}