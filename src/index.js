const express = require('express')
const app = express()
const router = require('./routes/inventoryRouter.js')
const connectDB = require('../config/db.js')

app.use(express.json())
connectDB()

app.use((req, res, next) => {
    console.log(`Method: ${req.method} and URL: ${req.url}`)
    next()
})

app.use('/', router)

app.use((error, req, res, next) => {
    console.log(error.stack)
    res.status(404).json({ error: error.message || 'Internal server error'})

})


const port = 3000



app.listen(port, () => {
    console.log(`Server running on port.. ${port}`)
})
