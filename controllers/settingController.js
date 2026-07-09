const Setting = require('../models/Setting');

// @desc    Get site settings
// @route   GET /api/settings
// @access  Public
const getSettings = async (req, res) => {
  try {
    let settings = await Setting.findOne();
    if (!settings) {
      settings = await Setting.create({});
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update site settings
// @route   PUT /api/settings
// @access  Public (temporary)
const updateSettings = async (req, res) => {
  try {
    let settings = await Setting.findOne();
    if (!settings) {
      settings = new Setting(req.body);
    } else {
      settings.phone = req.body.phone !== undefined ? req.body.phone : settings.phone;
      settings.email = req.body.email !== undefined ? req.body.email : settings.email;
      settings.address = req.body.address !== undefined ? req.body.address : settings.address;
      settings.instagram = req.body.instagram !== undefined ? req.body.instagram : settings.instagram;
      settings.facebook = req.body.facebook !== undefined ? req.body.facebook : settings.facebook;
      settings.metaTitle = req.body.metaTitle !== undefined ? req.body.metaTitle : settings.metaTitle;
      settings.metaDescription = req.body.metaDescription !== undefined ? req.body.metaDescription : settings.metaDescription;
      settings.emailAlerts = req.body.emailAlerts !== undefined ? req.body.emailAlerts : settings.emailAlerts;
    }
    
    const updatedSettings = await settings.save();
    res.json(updatedSettings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { getSettings, updateSettings };
