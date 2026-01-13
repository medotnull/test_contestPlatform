const express = require('express');
const mongoose = require('./db');
const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());
app.use('/api/auth/', require('./routes/auth/user'));
app.use('/api/contests', require('./routes/contest'));

app.listen(PORT, () => {
    console.log('✅ Server on port', PORT); 
});