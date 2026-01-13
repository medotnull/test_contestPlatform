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

// const mcqQuestionSchema = new mongoose.Schema({
//     id: {
//         type: mongoose.Schema.Types.ObjectId,
//         auto: true,
//         primaryKey: true,
//     },
//     contest_id: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'Contest',
//         required: true
//     },
//     question_text: { type: String, required: true },
//      options: { 
//     type: [
//       {
//         text: { type: String, required: true },
//         isCorrect: { type: Boolean, default: false }
//       }
//     ],
//     required: true,
//     validate: {
//       validator: function(options) {
//         return options.length === 4;
//       },
//       message: 'MCQ must have exactly 4 options'
//     }
//   },
//   correct_option_index: {
//     type: Number,
//     min: 0,
//     max: 3,
//     required: true
//   },
//   points: {
//     type: Number,
//     default: 1,
//     min: 0
//   },
//   created_at: {
//     type: Date,
//     default: Date.now
//   }, { timestamps: true }
// })

// const dsaProblemSchema = new mongoose.Schema({
//   id: { 
//     type: Number, 
//     required: true, 
//     unique: true },
//   contest_id: { 
//     type: mongoose.Schema.Types.ObjectId, 
//     ref: 'Contest', 
//     required: true },
//   title: { 
//     type: String, 
//     required: true, 
//     trim: true },
//   description: { 
//     type: String, 
//     required: true },
//   tags: { 
//     type: [String], 
//     default: [] },
//   points: { 
//     type: Number, 
//     default: 100, 
//     min: 0 },
//   time_limit: { 
//     type: Number, 
//     default: 2000, 
//     min: 100 }, 
//   memory_limit: { 
//     type: Number, 
//     default: 256, 
//     min: 64 }, 
//   created_at: { 
//     type: Date, 
//     default: Date.now }
// }, { timestamps: true });

const User = mongoose.model('User', UserSchema);
const Contest = mongoose.model('Contest', contestSchema);
// const McqQuestion = mongoose.model('McqQuestion', mcqQuestionSchema);
module.exports = { User, Contest };