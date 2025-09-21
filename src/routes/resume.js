const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { createResume, listResumes, updateResume, deleteResume } = require('../controllers/resumeController');

router.post('/', auth, createResume);
router.get('/', auth, listResumes);
router.put('/:id', auth, updateResume);
router.delete('/:id', auth, deleteResume);

module.exports = router;
