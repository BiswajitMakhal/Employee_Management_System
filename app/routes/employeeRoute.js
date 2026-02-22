const employyeController = require('../controllers/employeeController');
const express = require('express');
const authCheck = require('../middleware/authCheck')
const Router = express.Router();

Router.get('/employee/profile',authCheck,employyeController.getProfile);

module.exports = Router;