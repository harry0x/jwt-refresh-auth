const express = require('express')
const authController = require('../controllers/auth.controller')


const authRoutes = express.Router()

authRoutes.get('/register', authController.registerController)
authRoutes.get('/login', authController.loginController)

module.exports = authRoutes