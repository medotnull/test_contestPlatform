const express = require('express');
const mongoose = require('./db');

const app = express();

app.use(express.json());

app.use('/api', mainRouter);

mongoose.listen(3000, () => {
    conosole.log('Server on port 3000');
})