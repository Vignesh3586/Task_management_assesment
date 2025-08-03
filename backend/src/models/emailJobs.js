const db = require("../config/db")

// email jobs schema
const createEmailJobsTable = async () => {
    const exists = await db.schema.hasTable('email_jobs')
    if (!exists) {
        await db.schema.createTable('email_jobs', (table) => {
            table.increments('emailjob_id').primary();
            table.integer('task_id').unsigned().references('task_id').inTable('tasks').onDelete('CASCADE');
            table.string('status', 20);
            table.text('message');
            table.timestamp("created_at").defaultTo(db.fn.now())
        })
    }
}

module.exports = createEmailJobsTable
