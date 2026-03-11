const express = require('express')
const {
    CreateTask,
    GetAllTasks,
    GetTaskById,
    UpdateTask,
    DeleteTask
} = require('../controller/task.controller')
const { verifytoken } = require('../middleware/verifytoken')

const routes = express.Router()

// All task routes should be protected by token verification
routes.use(verifytoken)

routes.post('/create-task', CreateTask)
routes.get('/get-all-tasks', GetAllTasks)
routes.get('/get-task/:id', GetTaskById)
routes.patch('/update-task/:id', UpdateTask)
routes.delete('/delete-task/:id', DeleteTask)

module.exports = routes
