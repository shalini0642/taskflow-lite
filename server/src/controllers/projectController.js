const { ProjectRepository } = require('../repositories');
const {
  NotFoundError,
  AuthorizationError,
  ValidationError,
} = require('../utils/errorHandler');
const { validators } = require('../utils/validators');

const projectRepository = new ProjectRepository();

const getProjects = async (req, res, next) => {
  try {
    const projects = await projectRepository.findByUser(req.user.userId, {
      sort: { createdAt: -1 },
    });
    res.json({
      success: true,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

const createProject = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    // Validate input
    const titleError = validators.projectTitle(title);
    const descriptionError = validators.description(description);

    if (titleError || descriptionError) {
      return next(
        new ValidationError('Project creation validation failed', {
          title: titleError,
          description: descriptionError,
        })
      );
    }

    const project = await projectRepository.create({
      title,
      description,
      user: req.user.userId,
    });

    res.status(201).json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

const getProjectById = async (req, res, next) => {
  try {
    const project = await projectRepository.findByIdAndUser(
      req.params.id,
      req.user.userId
    );

    if (!project) {
      return next(new NotFoundError('Project'));
    }

    res.json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

const deleteProject = async (req, res, next) => {
  try {
    const project = await projectRepository.findByIdAndUser(
      req.params.id,
      req.user.userId
    );

    if (!project) {
      return next(new NotFoundError('Project'));
    }

    await projectRepository.delete(req.params.id);

    res.json({
      success: true,
      message: 'Project deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProjects, createProject, getProjectById, deleteProject };