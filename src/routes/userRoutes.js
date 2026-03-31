const express = require('express')
const router = express.Router()

const  userController = querire('../controller/userControllers.js')

router.get('/usuarios',
userController.listUsers)

module.export = router 