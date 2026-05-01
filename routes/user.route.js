const express = require('express')
const router = express.Router()
const {
    registerUserController,
    getUserController,
    loginUserController,
    getLoggedInUserController
} = require('../controllers/user.controller')

const authMiddleware = require('../middleware/auth.middleware.js')


router.post('/',registerUserController)
router.get('/profile',authMiddleware,getLoggedInUserController)
router.get('/getUser/:id',getUserController)
router.post('/login',loginUserController)

module.exports = router