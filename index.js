const express = require('express');
const app = express();
app.use(express.json());

const route = require('./route');
app.use('/', route);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server berjalan pada http://localhost:${port}`));

// Export handler for serverless platforms
const { generateAnnualCalendar } = require('./handler');
exports.generateAnnualCalendar = generateAnnualCalendar;
module.exports = app;
