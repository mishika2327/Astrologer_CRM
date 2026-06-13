'use strict';

const express  = require('express');
const router   = express.Router();
const ctrl     = require('../controllers/authController');
const { isGuest } = require('../middlewares/auth');
const { validateLogin, validateRegister } = require('../middlewares/validation');

router.get('/login',    isGuest, ctrl.getLogin);
router.post('/login',   isGuest, validateLogin,    ctrl.postLogin);
router.get('/register', isGuest, ctrl.getRegister);
router.post('/register',isGuest, validateRegister, ctrl.postRegister);
router.get('/logout',   ctrl.logout);

module.exports = router;
