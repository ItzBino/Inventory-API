const { default: mongoose } = require("mongoose");

const itemSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true,
    },
    quantity:{
        type:String
    },
    price:{
        type:String
    }
},{timestamps:true})

const Items = mongoose.model('Items',itemSchema)

module.exports = Items