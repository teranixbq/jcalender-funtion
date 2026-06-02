const express = require('express');
const router = express.Router();
const { generateAnnualCalendar } = require('./handler');

router.get('/', generateAnnualCalendar);

module.exports = router;
