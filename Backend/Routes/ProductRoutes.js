const express = require ('express');
const router = express.Router();
const { findall, create, update, remove} = require('../Controllar/ProductControllar');


router.post('/product/add', create);
router.get('/product/get', findall);
router.put('/product/update/:product_id', update );
router.delete('/product/remove/:product_id', remove);

module.exports = router;