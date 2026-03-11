const express = require('express')
const { UpdateUser, DeleteUser } = require('../controller/user.controller')
const imageupload = require('../middleware/imageupload')

const routes = express.Router()

routes.patch('/update-user/:id',imageupload.single('profileImage'),UpdateUser)
routes.delete('/delete-user/:id',DeleteUser)
module.exports = routes