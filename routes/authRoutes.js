const express = require('express');
const router = express.Router();
const { authUser, updateUserProfile, getUserProfile } = require('../controllers/authController');

router.post('/login', authUser);
router.route('/profile').get(getUserProfile).put(updateUserProfile);

module.exports = router;
