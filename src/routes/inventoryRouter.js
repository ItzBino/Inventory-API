const express = require('express')
const { itemRead } = require('../controller/itemGet')
const { itemCreate } = require('../controller/itemPost')
const router = express.Router()

router.get('/',(req,res)=>{
    console.log('Get Request')
    res.status(200).send('Inventory API is running')
})


router.get('/health',(req,res)=>{
    console.log('health url entered')
    res.status(201).json({message:'successfully created health'})
})

router.get('/items',itemRead)

router.post('/items',itemCreate)

module.exports = router