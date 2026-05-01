require('dotenv').config()
const connectDB = require('./config/db.config')
const express = require('express')
const app = express()
app.use(express.json())


connectDB()
const userRoutes = require('./routes/user.route.js')
app.use('/api/users',userRoutes)
const PORT = process.env.PORT
app.listen(PORT,()=>{
    console.log(`Running on PORT ${PORT}`)
})