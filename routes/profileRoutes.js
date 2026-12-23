const express = require('express');
const router = express.Router();

const profileController = require('../controllers/profileController');
const validateProfile = require('../middleware/validateProfile');

// Profile CRUD routes mounted at /api/profiles
router.get('/', profileController.getAllProfiles);
router.get('/:id', profileController.getProfileById);
router.post('/', validateProfile, profileController.createProfile);
router.put('/:id', validateProfile, profileController.updateProfile);
router.delete('/:id', profileController.deleteProfile);

module.exports = router;