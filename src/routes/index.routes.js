const express = require('express')

const routes = express.Router()


routes.use('/api',require('./api.routes'))

module.exports = routes