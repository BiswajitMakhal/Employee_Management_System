const express = require('express');
const managerController = require('../controllers/managerController');
const authCheck = require('../middleware/authCheck');

const Router = express.Router();

Router.post('/create/employee',authCheck,managerController.createEmployee);
Router.get('/employee',managerController.getEmployee);
Router.put('/employee/edit/:id',authCheck,managerController.updateEmployee);
Router.patch('/employee/reset/:id',authCheck,managerController.resetPassword);

module.exports = Router;