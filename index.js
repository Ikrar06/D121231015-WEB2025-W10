const tasks = require('./tasks.js');

const command = process.argv[2];
const args = process.argv.slice(3);

async function main() {
  try {
    if (!command || command === 'help') {
      showHelp();
      return;
    }

    if (command === 'add') {
      const title = args.join(' ');

      if (!title) {
        console.error('[x] Error: Task title is required');
        console.log('\nUsage: node index.js add <task>');
        process.exit(1);
      }

      const newTask = await tasks.addTask(title);
      console.log('[+] Task added successfully!');
      console.log(`Task: ${newTask.title} (ID: ${newTask.id})`);

    } else if (command === 'list') {
      const allTasks = await tasks.listTasks();

      if (allTasks.length === 0) {
        console.log('No tasks yet. Add one with: node index.js add "your task"');
        return;
      }

      console.log('\nTask List:');
      console.log('====================');

      allTasks.forEach(task => {
        const status = task.completed ? '[x] Selesai' : '[ ] Belum Selesai';
        console.log(`ID: ${task.id} | ${task.title} | Status: ${status}`);
      });

      console.log('====================');
      console.log(`Total: ${allTasks.length} task(s)\n`);

    } else if (command === 'done') {
      const id = args[0];

      if (!id) {
        console.error('[x] Error: Task ID is required');
        console.log('\nUsage: node index.js done <id>');
        process.exit(1);
      }

      const updatedTask = await tasks.completeTask(id);

      if (!updatedTask) {
        console.error(`[x] Error: Task with ID ${id} not found.`);
        process.exit(1);
      }

      console.log(`[+] Task #${id} marked as completed!`);

    } else if (command === 'delete') {
      const id = args[0];

      if (!id) {
        console.error('[x] Error: Task ID is required');
        console.log('\nUsage: node index.js delete <id>');
        process.exit(1);
      }

      const deleted = await tasks.deleteTask(id);

      if (!deleted) {
        console.error(`[x] Error: Task with ID ${id} not found.`);
        process.exit(1);
      }

      console.log(`[-] Task #${id} deleted successfully!`);

    } else {
      console.log(`[x] Unknown command: ${command}\n`);
      showHelp();
      process.exit(1);
    }

  } catch (error) {
    console.error('[x] Error:', error.message);
    process.exit(1);
  }
}

function showHelp() {
  console.log('Task Manager CLI\n');
  console.log('Usage:');
  console.log('  node index.js add <task>        Add a new task');
  console.log('  node index.js list              List all tasks');
  console.log('  node index.js done <id>         Mark task as completed');
  console.log('  node index.js delete <id>       Delete a task');
  console.log('\nExamples:');
  console.log('  node index.js add "Belajar Node.js"');
  console.log('  node index.js list');
  console.log('  node index.js done 1');
  console.log('  node index.js delete 2');
}

main();
