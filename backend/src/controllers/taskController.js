const { Task } = require('../models');

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.findAll({
      where: { user_id: req.user.id },
      order: [['id', 'DESC']]
    });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

exports.createTask = async (req, res) => {
  const { title, description, status = 'TODO' } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Title is required.' });
  }

  if (!['TODO', 'DONE'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status. Allowed: TODO, DONE.' });
  }

  try {
    const task = await Task.create({
      user_id: req.user.id,
      title,
      description,
      status
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

exports.updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  try {
    const task = await Task.findOne({
      where: {
        id,
        user_id: req.user.id
      }
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found or unauthorized.' });
    }

    if (status && !['TODO', 'DONE'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status. Allowed: TODO, DONE.' });
    }

    await task.update({
      title: title !== undefined ? title : task.title,
      description: description !== undefined ? description : task.description,
      status: status !== undefined ? status : task.status
    });

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

exports.deleteTask = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedCount = await Task.destroy({
      where: {
        id,
        user_id: req.user.id
      }
    });

    if (deletedCount === 0) {
      return res.status(404).json({ message: 'Task not found or unauthorized.' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};