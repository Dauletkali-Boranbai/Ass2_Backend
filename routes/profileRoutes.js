const express = require('express');
const controller = require('../controllers/profileController');
const validateId = require('../middleware/validateId');
const validateProfile = require('../middleware/validateProfile');

const router = express.Router();

router.get('/', controller.getProfiles);
router.get('/:id', validateId, controller.getProfile);
router.post('/', validateProfile, controller.createProfile);
router.put('/:id', validateId, validateProfile, controller.updateProfile);
router.delete('/:id', validateId, controller.deleteProfile);

module.exports = router;
