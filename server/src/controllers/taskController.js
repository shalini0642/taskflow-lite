const { TaskRepository } = require('../repositories');
const {
  NotFoundError,
  AuthorizationError,
  ValidationError,
} = require('../utils/errorHandler');
const { validators } = require('../utils/validators');

const taskRepository = new TaskRepository();

const getProjectTasks = async (req, res, next) => {
  try {
    const tasks = await taskRepository.findByProject(req.params.projectId, {
      sort: { createdAt: -1 },
    });
    res.json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, dueDate, project } = req.body;

    // Validate input
    const titleError = validators.taskTitle(title);
    const descriptionError = validators.description(description);
    const priorityError = priority ? validators.priority(priority) : null;
    const dueDateError = dueDate ? validators.dueDate(dueDate) : null;

    if (titleError || descriptionError || priorityError || dueDateError) {
      return next(
        new ValidationError('Task creation validation failed', {
          title: titleError,
          description: descriptionError,
          priority: priorityError,
          dueDate: dueDateError,
        })
      );
    }

    if (!project) {
      return next(new ValidationError('Project ID is required', { project: 'Project ID is required' }));
    }

    const task = await taskRepository.create({
      title,
      description,
      priority: priority || 'medium',
      dueDate,
      project,
      user: req.user.userId,
    });

    res.status(201).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { title, description, priority, dueDate, status } = req.body;
    
    const task = await taskRepository.findByIdAndUser(
      req.params.id,
      req.user.userId
    );

    if (!task) {
      return next(new NotFoundError('Task'));
    }

    // Validate fields if provided
    if (title !== undefined) {
      const error = validators.taskTitle(title);
      if (error) return next(new ValidationError('Invalid title', { title: error }));
    }
    if (priority !== undefined) {
      const error = validators.priority(priority);
      if (error) return next(new ValidationError('Invalid priority', { priority: error }));
    }
    if (status !== undefined) {
      const error = validators.status(status);
      if (error) return next(new ValidationError('Invalid status', { status: error }));
    }

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (priority !== undefined) updateData.priority = priority;
    if (dueDate !== undefined) updateData.dueDate = dueDate;
    if (status !== undefined) updateData.status = status;

    const updated = await taskRepository.update(req.params.id, updateData);

    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await taskRepository.findByIdAndUser(
      req.params.id,
      req.user.userId
    );

    if (!task) {
      return next(new NotFoundError('Task'));
    }

    await taskRepository.delete(req.params.id);

    res.json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

const updateTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const statusError = validators.status(status);
    if (statusError) {
      return next(new ValidationError('Invalid status', { status: statusError }));
    }

    const task = await taskRepository.findByIdAndUser(
      req.params.id,
      req.user.userId
    );

    if (!task) {
      return next(new NotFoundError('Task'));
    }

    const updated = await taskRepository.update(req.params.id, { status });

    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

const getMyTasks = async (req, res, next) => {
  try {
    const tasks = await taskRepository.findByUser(req.user.userId, {
      sort: { dueDate: 1 },
    });
    res.json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProjectTasks,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
  getMyTasks,
};