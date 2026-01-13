const mongoose = require('mongoose');
const config = require('./config');
const { timeStamp } = require('console');


mongoose.connect(config.mongoURI);

const UserSchema = new mongoose.Schema({
    id: {
        type: mongoose.Schema.Types.ObjectId,
        auto: true,
        primaryKey: true,
    },
    name: {
        type: String, required: true
    },
    email: { 
        type: String, 
        unique: true, 
        required: true,
        match: [/^\S+@\S+\.\S+$/, 'Please use a valid email'],
    },
    password: { 
        type: String, required: true
    },
    role: {
        type: String,
        enum: {
            values: ['creator', 'contestee'],
            message: 'Role must be creator or contestee'
        },
        default: 'contestee'  
  },
    createdAt: { 
        type: Date, default: Date.now
    }
})

const contestSchema = new mongoose.Schema({
    id: {
        type: mongoose.Schema.Types.ObjectId,
        auto: true,
        primaryKey: true,
    },
    title: { type: String, required: true },
    description: { type: String, required: true },
    creator_id: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true },
    start_time: {
        type: Date, required: true
    },
    end_time: { type: Date, required: true},
    created_at: { type: Date, default: Date.now },
    timeStamp: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);
const Contest = mongoose.model('Contest', contestSchema);

module.exports = { User, Contest };
