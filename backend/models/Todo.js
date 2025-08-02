const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  text: { type: String, required: true },
  imageUrl: { type: String },
  status: { type: String, enum: ['pending', 'completed'], default: 'pending' }
}, { timestamps: true }); 
module.exports = mongoose.model('Todo', todoSchema);