const taskModel = require("../model/task.model")

exports.CreateTask = async (req, res) => {
    try {
        const { title, description, status, dueDate } = req.body
        const user = req.user._id // Assuming req.user is populated by verifyToken middleware

        const task = await taskModel.create({
            title,
            description,
            status,
            dueDate,
            user
        })

        return res.status(201).json({ message: 'Task created successfully', task })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'Server error' })
    }
}

exports.GetAllTasks = async (req, res) => {
    try {
        const tasks = await taskModel.find({ isDelete: false, user: req.user._id })
        return res.json({ message: 'Tasks retrieved successfully', tasks })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'Server error' })
    }
}

exports.GetTaskById = async (req, res) => {
    try {
        const { id } = req.params
        const task = await taskModel.findOne({ _id: id, isDelete: false, user: req.user._id })

        if (!task) {
            return res.status(404).json({ message: 'Task not found' })
        }

        return res.json({ message: 'Task retrieved successfully', task })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'Server error' })
    }
}

exports.UpdateTask = async (req, res) => {
    try {
        const { id } = req.params
        const task = await taskModel.findOneAndUpdate(
            { _id: id, user: req.user._id },
            { ...req.body },
            { new: true }
        )

        if (!task) {
            return res.status(404).json({ message: 'Task not found or unauthorized' })
        }

        return res.json({ message: 'Task updated successfully', task })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'Server error' })
    }
}

exports.DeleteTask = async (req, res) => {
    try {
        const { id } = req.params
        const task = await taskModel.findOneAndUpdate(
            { _id: id, user: req.user._id },
            { isDelete: true },
            { new: true }
        )

        if (!task) {
            return res.status(404).json({ message: 'Task not found or unauthorized' })
        }

        return res.json({ message: 'Task deleted successfully', task })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'Server error' })
    }
}
