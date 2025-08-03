const { Worker } = require('bullmq');
const { connection } = require('../config/redis');
const db = require('../config/db');

// task process worker
const processTask = async (task) => {
  const delay = Math.floor(Math.random() * 5000) + 5000;
  await new Promise(r => setTimeout(r, 20000));
  await db('tasks')
    .where('task_id', task.data.taskId)
    .update({ status: 'completed' });
  if (global.io) {
    global.io.emit('taskUpdated', { taskId: task.data.taskId, status: 'completed' });
  }
};

const taskProcessWorker = new Worker('taskProcess', processTask, { connection });

module.exports = { taskProcessWorker, processTask };
