require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const itemRouter = require('./routes/items');
const console = require('node:console');

const app = express();
app.use(express.json());

app.use('/api/item',itemRouter);

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('MongoDB terhubung');
        app.listen(PORT, () => console.log('server berjalan di http://localhost:${PORT}'))
    })