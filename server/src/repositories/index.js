/**
 * Repository Pattern Implementation inspired by taskcafe
 * Centralizes all database operations
 */

const User = require('../models/User');
const Project = require('../models/Project');
const Task = require('../models/Task');

/**
 * User Repository
 */
class UserRepository {
  async findById(userId) {
    return User.findById(userId).select('-password');
  }

  async findByEmail(email) {
    return User.findOne({ email });
  }

  async create(userData) {
    const user = new User(userData);
    await user.save();
    return user.toObject({ versionKey: false });
  }

  async update(userId, updateData) {
    return User.findByIdAndUpdate(userId, updateData, { new: true }).select(
      '-password'
    );
  }

  async delete(userId) {
    return User.findByIdAndDelete(userId);
  }
}

/**
 * Project Repository
 */
class ProjectRepository {
  async findByUser(userId, options = {}) {
    const { skip = 0, limit = 50, sort = { createdAt: -1 } } = options;
    return Project.find({ user: userId })
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean();
  }

  async findById(projectId) {
    return Project.findById(projectId).lean();
  }

  async findByIdAndUser(projectId, userId) {
    return Project.findOne({ _id: projectId, user: userId }).lean();
  }

  async create(projectData) {
    const project = new Project(projectData);
    await project.save();
    return project.toObject({ versionKey: false });
  }

  async update(projectId, updateData) {
    return Project.findByIdAndUpdate(projectId, updateData, { new: true }).lean();
  }

  async delete(projectId) {
    return Project.findByIdAndDelete(projectId);
  }

  async deleteAllByUser(userId) {
    return Project.deleteMany({ user: userId });
  }

  async countByUser(userId) {
    return Project.countDocuments({ user: userId });
  }
}

/**
 * Task Repository
 */
class TaskRepository {
  async findByProject(projectId, options = {}) {
    const { skip = 0, limit = 100, sort = { createdAt: -1 } } = options;
    return Task.find({ project: projectId })
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean();
  }

  async findById(taskId) {
    return Task.findById(taskId).lean();
  }

  async findByIdAndUser(taskId, userId) {
    return Task.findOne({ _id: taskId, user: userId }).lean();
  }

  async findByUser(userId, options = {}) {
    const { skip = 0, limit = 100, sort = { dueDate: 1 } } = options;
    return Task.find({ user: userId })
      .populate('project', 'title')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean();
  }

  async create(taskData) {
    const task = new Task(taskData);
    await task.save();
    return task.toObject({ versionKey: false });
  }

  async update(taskId, updateData) {
    return Task.findByIdAndUpdate(taskId, updateData, { new: true }).lean();
  }

  async delete(taskId) {
    return Task.findByIdAndDelete(taskId);
  }

  async deleteAllByUser(userId) {
    return Task.deleteMany({ user: userId });
  }

  async deleteAllByProject(projectId) {
    return Task.deleteMany({ project: projectId });
  }

  async countByProject(projectId) {
    return Task.countDocuments({ project: projectId });
  }

  async countByUser(userId) {
    return Task.countDocuments({ user: userId });
  }

  async countCompletedByUser(userId) {
    return Task.countDocuments({ user: userId, status: 'done' });
  }

  async findUpcomingByUser(userId, limit = 5) {
    return Task.find({ user: userId })
      .sort({ dueDate: 1 })
      .limit(limit)
      .lean();
  }
}

/**
 * Repository Factory
 */
class RepositoryFactory {
  static createUserRepository() {
    return new UserRepository();
  }

  static createProjectRepository() {
    return new ProjectRepository();
  }

  static createTaskRepository() {
    return new TaskRepository();
  }
}

module.exports = {
  UserRepository,
  ProjectRepository,
  TaskRepository,
  RepositoryFactory,
};
