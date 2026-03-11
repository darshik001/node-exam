const { json } = require('express')
const userModel = require('../model/user.model')
const bcrypt  = require('bcrypt')
let jwt = require('jsonwebtoken')
exports.Register = async(req,res)=>{
    try {
        let user = await userModel.findOne({email:req.body.email})
        let profileImage = ''
        if(user){
            return res.json({message:'Email already exiest'})
        }

        if(req.file){
            profileImage = `/uploads/${req.file.filename}`
        }

        let haspassword = await bcrypt.hash(req.body.password,10)

        user = await userModel.create({
            ...req.body,
            password:haspassword,
            profileImage:profileImage
        })
       
        return res.json({message:'user register successfully',user})

    } catch (error) {
        console.log(error)
        res.json({message:'server error'})
    }
}


exports.Login = async(req,res)=>{
    try {
        let user = await userModel.findOne({email:req.body.email})
        if(!user){
            return res.json({message:'user not found'})
        } 

        let matchpassword = await bcrypt.compare(req.body.password,user.password)

        if(!matchpassword){
            return res.json({message:'password not mathc'})
        }

        let token = jwt.sign({userId:user._id,role:user.role},'devlop')
        return res.json({message:'user login successfully',token})

    } catch (error) {
        console.log(error)
        return res.json({message:"server error"})
    }
}