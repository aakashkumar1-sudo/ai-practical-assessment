const express = require('express')
const mongoose = require('mongoose')
const Ticket = require('../models/Ticket')
const Comment = require('../models/Comment')
const User = require('../models/User')

const tickets = express.Router()
const STATUS = { OPEN: 0, WAITING: 1, CLOSED: 2 }
const TRANSITIONS = { [STATUS.OPEN]: [STATUS.WAITING], [STATUS.WAITING]: [STATUS.OPEN, STATUS.CLOSED], [STATUS.CLOSED]: [STATUS.OPEN] }
const PRIORITIES = ['low', 'medium', 'high', 'urgent']
const isValidId = id => mongoose.Types.ObjectId.isValid(id)
const userFields = 'name first_name last_name email role'

const userName = user => {
  if (!user) return null
  return user.name || `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.email
}
const serializeTicket = (ticket, comments = []) => {
  const raw = ticket.toObject ? ticket.toObject() : ticket
  return {
    ...raw,
    assignedTo: raw.assignedTo ? { ...raw.assignedTo, name: userName(raw.assignedTo) } : null,
    createdBy: raw.createdBy ? { ...raw.createdBy, name: userName(raw.createdBy) } : null,
    comments: comments.map(comment => ({ ...comment.toObject(), createdBy: comment.createdBy ? { ...comment.createdBy.toObject(), name: userName(comment.createdBy) } : null }))
  }
}
const validateTicket = (body, partial = false) => {
  const fields = {}
  if (!partial || body.title !== undefined) {
    if (typeof body.title !== 'string' || !body.title.trim()) fields.title = 'Title is required.'
    else if (body.title.trim().length > 160) fields.title = 'Title must be 160 characters or fewer.'
  }
  if (!partial || body.description !== undefined) {
    if (typeof body.description !== 'string' || !body.description.trim()) fields.description = 'Description is required.'
    else if (body.description.trim().length > 10000) fields.description = 'Description must be 10,000 characters or fewer.'
  }
  if (body.priority !== undefined && !PRIORITIES.includes(body.priority)) fields.priority = 'Priority must be low, medium, high or urgent.'
  for (const key of ['assignedTo', 'createdBy']) if (body[key] !== undefined && body[key] !== null && body[key] !== '' && !isValidId(body[key])) fields[key] = 'Select a valid seeded user.'
  return fields
}
const ensureUserExists = async id => !id || await User.exists({ _id: id })
const findTicket = id => Ticket.findById(id).populate('assignedTo', userFields).populate('createdBy', userFields)

tickets.get('/getTicketAll', async (req, res) => {
  try { res.json((await Ticket.find({}).sort({ createdAt: -1 }).populate('assignedTo', userFields).populate('createdBy', userFields)).map(ticket => serializeTicket(ticket))) } catch (error) { res.status(500).json({ error: 'Unable to load tickets.' }) }
})

tickets.get('/users', async (req, res) => {
  try { res.json((await User.find({}).select(userFields).sort({ email: 1 })).map(user => ({ ...user.toObject(), name: userName(user) }))) } catch (error) { res.status(500).json({ error: 'Unable to load seeded users.' }) }
})

tickets.post('/addTickets', async (req, res) => {
  const fields = validateTicket(req.body)
  if (!req.body.createdBy) fields.createdBy = 'A signed-in user is required.'
  if (Object.keys(fields).length) return res.status(422).json({ error: 'Please correct the highlighted fields.', fields })
  if (!await ensureUserExists(req.body.createdBy) || !await ensureUserExists(req.body.assignedTo)) return res.status(422).json({ error: 'Assigned and creating users must be seeded users.' })
  try {
    const ticket = await Ticket.create({ title: req.body.title.trim(), description: req.body.description.trim(), priority: req.body.priority || 'medium', assignedTo: req.body.assignedTo || null, createdBy: req.body.createdBy })
    if (req.body.initialComment && req.body.initialComment.trim()) await Comment.create({ ticketId: ticket._id, message: req.body.initialComment.trim(), createdBy: req.body.createdBy })
    res.status(201).json(serializeTicket(await findTicket(ticket._id)))
  } catch (error) { res.status(400).json({ error: 'Unable to create the ticket.' }) }
})

tickets.get('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid ticket ID.' })
  try {
    const ticket = await findTicket(req.params.id)
    if (!ticket) return res.status(404).json({ error: 'Ticket not found.' })
    const comments = await Comment.find({ ticketId: ticket._id }).sort({ createdAt: 1 }).populate('createdBy', userFields)
    res.json(serializeTicket(ticket, comments))
  } catch (error) { res.status(500).json({ error: 'Unable to load ticket details.' }) }
})

tickets.put('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid ticket ID.' })
  const fields = validateTicket(req.body, true)
  if (Object.keys(fields).length) return res.status(422).json({ error: 'Please correct the highlighted fields.', fields })
  if (req.body.assignedTo !== undefined && !await ensureUserExists(req.body.assignedTo)) return res.status(422).json({ error: 'Assigned user must be a seeded user.' })
  const update = {}
  for (const key of ['title', 'description', 'priority']) if (req.body[key] !== undefined) update[key] = typeof req.body[key] === 'string' ? req.body[key].trim() : req.body[key]
  if (req.body.assignedTo !== undefined) update.assignedTo = req.body.assignedTo || null
  try { const ticket = await Ticket.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true }).populate('assignedTo', userFields).populate('createdBy', userFields); if (!ticket) return res.status(404).json({ error: 'Ticket not found.' }); res.json(serializeTicket(ticket)) } catch (error) { res.status(400).json({ error: 'Unable to update ticket.' }) }
})

tickets.put('/:id/status', async (req, res) => {
  if (!isValidId(req.params.id) || !Number.isInteger(req.body.status)) return res.status(400).json({ error: 'A valid next status is required.' })
  try { const ticket = await Ticket.findById(req.params.id); if (!ticket) return res.status(404).json({ error: 'Ticket not found.' }); if (!TRANSITIONS[ticket.status].includes(req.body.status)) return res.status(409).json({ error: 'That status transition is not allowed for this ticket.' }); ticket.status = req.body.status; await ticket.save(); res.json(serializeTicket(await findTicket(ticket._id))) } catch (error) { res.status(400).json({ error: 'Unable to change ticket status.' }) }
})

tickets.post('/:id/comments', async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid ticket ID.' })
  if (typeof req.body.message !== 'string' || !req.body.message.trim()) return res.status(422).json({ error: 'A comment cannot be empty.', fields: { message: 'A comment cannot be empty.' } })
  if (!isValidId(req.body.createdBy) || !await ensureUserExists(req.body.createdBy)) return res.status(422).json({ error: 'A seeded comment author is required.' })
  try { const ticket = await findTicket(req.params.id); if (!ticket) return res.status(404).json({ error: 'Ticket not found.' }); await Comment.create({ ticketId: ticket._id, message: req.body.message.trim(), createdBy: req.body.createdBy }); const comments = await Comment.find({ ticketId: ticket._id }).sort({ createdAt: 1 }).populate('createdBy', userFields); res.status(201).json(serializeTicket(ticket, comments)) } catch (error) { res.status(400).json({ error: 'Unable to add your comment.' }) }
})

module.exports = tickets
