const Event = require('../models/events.model');
const sendError = require('../utils/sendError');

function sendEvent(res, event) {
  if (!event) return sendError(res, 404, 'Event not found');
  res.json({ data: event });
}

async function list(req, res) {
  const events = await Event.findAll({ city: req.query.city });
  res.json({ count: events.length, data: events });
}

async function getOne(req, res) {
  sendEvent(res, await Event.findById(req.params.id));
}

async function create(req, res) {
  const event = await Event.create(req.body);
  res.status(201).set('Location', `/api/events/${event.id}`).json({ data: event });
}

async function replace(req, res) {
  sendEvent(res, await Event.replace(req.params.id, req.body));
}

async function update(req, res) {
  sendEvent(res, await Event.update(req.params.id, req.body));
}

async function remove(req, res) {
  const deleted = await Event.remove(req.params.id);
  if (!deleted) return sendError(res, 404, 'Event not found');
  res.status(204).end();
}

module.exports = { list, getOne, create, replace, update, remove };
