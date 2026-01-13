const express = required('express');
const userRouter = require('./user');
const mainRouter = express.Router();

const router = express.Router();

app.use('/api', mainRouter);
router.use('/signup', userRouter);