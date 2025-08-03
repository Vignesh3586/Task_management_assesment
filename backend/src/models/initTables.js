const tasksTable = require('./tasksModel')
const tasksDocumentsTable = require('./tasksDocumentsModel')
const emailJobsTable = require('./emailJobs')

// initilize the tables
const initTables = async () => {
    await tasksTable()
    await tasksDocumentsTable()
    await emailJobsTable()
}

module.exports = initTables