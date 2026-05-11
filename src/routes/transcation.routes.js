
const router = require('express').Router();
const controller = require('../controller/transaction.controller');
const auth = require('../middleware/auth.middleware');

router.post('/',auth,controller.create);
router.get('/',auth,controller.getAll);
router.get('/current-month',auth,controller.currentMonth);
router.get('/history',auth,controller.history);
router.get('/:id',auth,controller.getOne);
router.put('/:id',auth,controller.update);
router.delete('/:id',auth,controller.delete);

module.exports = router;
