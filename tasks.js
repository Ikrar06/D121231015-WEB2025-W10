const fs = require('fs').promises;
const path = require('path');

const tasksFilePath = path.join(__dirname, 'tasks.json');

async function loadTasks() {
  try {
    const data = await fs.readFile(tasksFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      await saveTasks([]);
      return [];
    }
    await saveTasks([]);
    return [];
  }
}

async function saveTasks(tasks) {
  try {
    const data = JSON.stringify(tasks, null, 2);
    await fs.writeFile(tasksFilePath, data, 'utf8');
  } catch (error) {
    throw new Error('Failed to save tasks: ' + error.message);
  }
}

async function addTask(title) {
  if (!title || title.trim() === '') {
    throw new Error('Task title cannot be empty');
  }

  const tasks = await loadTasks();

  let newId = 1;
  if (tasks.length > 0) {
    const maxId = Math.max(...tasks.map(task => task.id));
    newId = maxId + 1;
  }

  const newTask = {
    id: newId,
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  await saveTasks(tasks);

  return newTask;
}

async function listTasks() {
  const tasks = await loadTasks();
  return tasks;
}

async function completeTask(id) {
  const taskId = Number(id);
  const tasks = await loadTasks();

  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return null;
  }

  task.completed = true;
  await saveTasks(tasks);

  return task;
}

async function deleteTask(id) {
  const taskId = Number(id);
  const tasks = await loadTasks();

  const initialLength = tasks.length;
  const filteredTasks = tasks.filter(t => t.id !== taskId);

  if (filteredTasks.length === initialLength) {
    return false;
  }

  await saveTasks(filteredTasks);
  return true;
}

module.exports = {
  addTask,
  listTasks,
  completeTask,
  deleteTask
};
