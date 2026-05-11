
const router = require('express').Router();
const controller = require('../controller/spend.controller');
const auth = require('../middleware/auth.middleware');

router.get('/total',auth,controller.getTotal);

module.exports = router;
