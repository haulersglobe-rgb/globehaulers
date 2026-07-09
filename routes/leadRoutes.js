const express = require('express');
const router = express.Router();
const { createLead, getLeads, updateLeadStatus, deleteLead } = require('../controllers/leadController');

// Temporarily removing protect, admin middleware for admin portal testing
router.route('/').post(createLead).get(getLeads);
router.route('/:id').put(updateLeadStatus).delete(deleteLead);

module.exports = router;
