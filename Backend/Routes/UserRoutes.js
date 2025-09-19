const express = require ('express');
const router = express.Router();
const { findall, create} = require('../Controllar/UserControllar');


router.post('/signup', create);
router.get('/user/get', findall);

module.exports = router;