const crypto = require('node:crypto');
const fs = require('node:fs/promises');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'events.json');

const isText = (v) => typeof v === 'string' && v.trim() !== '';

function isDate(v) {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const date = new Date(v);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === v;
}

const rules = {
  title: [isText, 'title must be a non-empty string'],
  city: [isText, 'city must be a non-empty string'],
  date: [isDate, 'date must be a valid date in YYYY-MM-DD format'],
  capacity: [(v) => Number.isInteger(v) && v > 0, 'capacity must be a positive integer'],
};

function validateEvent(body, { partial = false } = {}) {
  const errors = [];
  const data = {};
  for (const [field, [isValid, message]] of Object.entries(rules)) {
    if (body[field] === undefined) {
      if (!partial) errors.push(`${field} is required`);
    } else if (isValid(body[field])) {
      data[field] = body[field];
    } else {
      errors.push(message);
    }
  }
  return { errors, data };
}

async function writeAll(events) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(events, null, 2));
}

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, 'utf-8'));
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function findAll({ city } = {}) {
  const events = await readAll();
  if (city === undefined) return events;
  const wanted = String(city).toLowerCase();
  return events.filter((e) => e.city.toLowerCase() === wanted);
}

async function findById(id) {
  const events = await readAll();
  return events.find((e) => e.id === id);
}

async function create(data) {
  const now = new Date().toISOString();
  const event = { id: crypto.randomUUID(), ...data, createdAt: now, updatedAt: now };
  const events = await readAll();
  events.push(event);
  await writeAll(events);
  return event;
}

async function save(id, change) {
  const events = await readAll();
  const index = events.findIndex((e) => e.id === id);
  if (index === -1) return undefined;
  events[index] = { ...change(events[index]), updatedAt: new Date().toISOString() };
  await writeAll(events);
  return events[index];
}

const replace = (id, data) => save(id, ({ createdAt }) => ({ id, ...data, createdAt }));

const update = (id, data) => save(id, (old) => ({ ...old, ...data }));

async function remove(id) {
  const events = await readAll();
  const rest = events.filter((e) => e.id !== id);
  if (rest.length === events.length) return false;
  await writeAll(rest);
  return true;
}

module.exports = { validateEvent, findAll, findById, create, replace, update, remove };
