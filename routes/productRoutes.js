const express = require("express");
const router = express.Routes();
const {addprod , findprod , removeprod} = require('../controller/productController');

router.post('/addproduct',addprod);
router.get('/findproduct',findprod);
router.delete('/removeproduct',removeprod);

module.exports = router;