const Items = require("../model/itemModel")

exports.itemCreate = async (req, res) => {
    try {
        const { name, quantity, price } = req.body
        let items = new Items({name,quantity,price})
        await items.save()
        res.status(200).json({
            items,
            success: true,
            message: 'successfully created'
        })
        console.log('Posting Data..')

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Database Error' })

    }
}