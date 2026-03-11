const express = require('express')
const imageupload = require('../middleware/imageupload')
const { Register ,Login} = require('../controller/auth.controller')
const { verifytoken } = require('../middleware/verifytoken')

const routes = express.Router()


routes.post('/register',imageupload.single('profileImage'),Register)
routes.post('/login',Login)

routes.use('/user',verifytoken,require('./user.routes'))
routes.use('/task', require('./task.routes'))

module.exports = routes