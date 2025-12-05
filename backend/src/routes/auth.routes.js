const express = require("express");
const router = express.Router();

// IMPORT DES CONTROLLERS
const { register, login } = require("../controllers/auth.controller");

// ROUTES
router.post("/register", register);
router.post("/login", login);

module.exports = router;
