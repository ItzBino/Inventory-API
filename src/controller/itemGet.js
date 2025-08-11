const Items = require("../model/itemModel");

exports.itemRead = async (req, res) => {
    try {
        const items = await Items.find();

        if (items.length === 0) {
            return res.status(404).json({ message: 'No items found' });
        }

        res.json({ data: items });
        console.log("Getting Data..")

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Database error' });
    }
}