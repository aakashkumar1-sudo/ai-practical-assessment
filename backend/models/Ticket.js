const mongoose = require('mongoose')
const Schema = mongoose.Schema

const TicketSchema = new Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, required: true, trim: true, maxlength: 10000 },
  priority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' },
  status: { type: Number, enum: [0, 1, 2], default: 0 },
  assignedTo: { type: Schema.Types.ObjectId, ref: 'users', default: null },
  createdBy: { type: Schema.Types.ObjectId, ref: 'users', required: true }
}, { timestamps: true })

module.exports = mongoose.model('ticket', TicketSchema)
