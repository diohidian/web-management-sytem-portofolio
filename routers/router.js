const express = require("express");
const router = express.Router();
const HomeController = require("../controllers/home.controller");
const homeController = new HomeController()

router.get("/home", homeController.index)

module.exports = router;