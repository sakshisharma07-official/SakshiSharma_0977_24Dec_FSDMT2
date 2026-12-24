
const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/inventoryDB')
.then(() => {
    console.log('MongoDB Connected Successfully');

    app.listen(3000, () => {
        console.log('Server running on port 3000');
    });
})
.catch((error) => {
    console.log('MongoDB Connection Error:', error.message);
});

// Product Schema
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    quantity: {
        type: Number,
        required: true,
        min: 0,
        validate: {
            validator: Number.isInteger,
            message: 'Quantity must be an integer'
        }
    }
});

// Product Model
const Product = mongoose.model('Product', productSchema);

// CREATE - POST
app.post('/products', async (req, res) => {
    try {
        const { name, category, price, quantity } = req.body;

        if (
            !name || !category ||
            typeof price !== 'number' || !Number.isFinite(price) ||
            typeof quantity !== 'number' || !Number.isFinite(quantity)
        ) {
            return res.status(400).json({
                message: 'All fields are required and price and quantity must be numbers'
            });
        }

        const product = new Product({
            name,
            category,
            price,
            quantity
        });

        const savedProduct = await product.save();

        res.status(201).json(savedProduct);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// READ - GET ALL
app.get('/products', async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE - PUT
app.put('/products/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Product ID'
            });
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json(updatedProduct);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE
app.delete('/products/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Product ID'
            });
        }

        const deletedProduct = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!deletedProduct) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json({
            message: 'Product deleted successfully'
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});
