const express = require('express');
const router = express.Router();
const hintController = require('../controllers/hintController');

router.post('/get-hint', hintController.getSqlHint);

module.exports = router;