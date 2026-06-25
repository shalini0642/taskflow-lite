const express = require('express');
const { getProjects, createProject, getProjectById, deleteProject } = require('../controllers/projectController');
const authMiddleware = require('../middleware/authMiddleware');
const { asyncHandler } = require('../middleware/errorMiddleware');

const router = express.Router();

router.get('/', authMiddleware, asyncHandler(getProjects));
router.post('/', authMiddleware, asyncHandler(createProject));
router.get('/:id', authMiddleware, asyncHandler(getProjectById));
router.delete('/:id', authMiddleware, asyncHandler(deleteProject));

module.exports = router;