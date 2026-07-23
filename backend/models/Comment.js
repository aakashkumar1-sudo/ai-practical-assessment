const mongoose = require('mongoose')
const Schema = mongoose.Schema

const CommentSchema = new Schema({
  ticketId: { type: Schema.Types.ObjectId, ref: 'ticket', required: true, index: true },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
  createdBy: { type: Schema.Types.ObjectId, ref: 'users', required: true }
}, { timestamps: { createdAt: true, updatedAt: false } })

module.exports = mongoose.model('comment', CommentSchema)
