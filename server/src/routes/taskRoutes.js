const express = require('express');
const { getProjectTasks, createTask, updateTask, deleteTask, updateTaskStatus, getMyTasks } = require('../controllers/taskController');
const authMiddleware = require('../middleware/authMiddleware');
const { asyncHandler } = require('../middleware/errorMiddleware');

const router = express.Router();

router.get('/project/:projectId', authMiddleware, asyncHandler(getProjectTasks));
router.get('/my', authMiddleware, asyncHandler(getMyTasks));
router.post('/', authMiddleware, asyncHandler(createTask));
router.put('/:id', authMiddleware, asyncHandler(updateTask));
router.delete('/:id', authMiddleware, asyncHandler(deleteTask));
router.patch('/:id/status', authMiddleware, asyncHandler(updateTaskStatus));

module.exports = router;