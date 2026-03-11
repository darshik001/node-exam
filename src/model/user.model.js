const mongoose = require('mongoose')


const userSchema = mongoose.Schema({
    firstname: {
        type: String,
        trim: true,
    },
    lastname: {
        type: String,
        trim: true,
    },
    email: {
        type: String,
        uniqe: true,
        index: true,
        required:true
    },
    password: {
        type: String,
        required: true
    },
    role:{
        type:String,
        enum:['admin','user'],
        default:'user'
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'other'],
        default: 'other'
    },
    profileImage: {
        type: String
    },
    isDelete:{
        type:Boolean,
        default:false
    }
})


module.exports = mongoose.model('users',userSchema)