
const router = require('express').Router();
const controller = require('../controller/users.controller');
const auth = require('../middleware/auth.middleware');

router.post('/register',controller.register);
router.post('/login',controller.login);

router.get('/',auth,controller.getUsers);
router.get('/:id',auth,controller.getUser);
router.put('/:id',auth,controller.updateUser);
router.delete('/:id',auth,controller.deleteUser);

module.exports = router;


