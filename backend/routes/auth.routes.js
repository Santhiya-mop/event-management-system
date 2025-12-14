const express = require("express");
console.log("AUTH ROUTES FILE LOADED");

const router = express.Router();
const authController = require("../controllers/auth.controller");

router.post("/register", authController.register);
router.post("/login", authController.login);

module.exports = router;
