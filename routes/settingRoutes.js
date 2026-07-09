const express = require('express');
const router = express.Router();
const { getSettings, updateSettings } = require('../controllers/settingController');

// Temporarily without auth middleware to support the admin panel
router.route('/').get(getSettings).put(updateSettings);

module.exports = router;
