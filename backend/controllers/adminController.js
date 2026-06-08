const path = require('path');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const storage = require('../utils/storage');

const adminsFile = path.join(__dirname, '../data/admins.json');
const sessionsFile = path.join(__dirname, '../data/adminSessions.json');
const adminDataFile = path.join(__dirname, '../data/adminData.json');

async function ensureDefaults() {
  await storage.readJson(adminsFile, []);
  await storage.readJson(sessionsFile, []);
  await storage.readJson(adminDataFile, []);
}

async function registerAdmin(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }

  const admins = await storage.readJson(adminsFile, []);
  const exists = admins.find((item) => item.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(400).json({ error: 'Admin already exists.' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const newAdmin = {
    id: crypto.randomUUID(),
    name,
    email,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  admins.push(newAdmin);
  await storage.writeJson(adminsFile, admins);
  await ensureDefaults();

  return res.json({ message: 'Admin registered successfully.', admin: { id: newAdmin.id, name, email } });
}

async function loginAdmin(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const admins = await storage.readJson(adminsFile, []);
  const admin = admins.find((item) => item.email.toLowerCase() === email.toLowerCase());
  if (!admin) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  const passwordMatch = await bcrypt.compare(password, admin.passwordHash);
  if (!passwordMatch) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  const token = crypto.randomUUID();
  const sessions = await storage.readJson(sessionsFile, []);
  sessions.push({ token, adminId: admin.id, createdAt: new Date().toISOString() });
  await storage.writeJson(sessionsFile, sessions);

  return res.json({ message: 'Login successful.', token, admin: { id: admin.id, name: admin.name, email: admin.email } });
}

async function getAdminMe(req, res) {
  const token = req.headers['x-admin-token'] || req.query.token;
  if (!token) {
    return res.status(401).json({ error: 'Missing admin token.' });
  }

  const sessions = await storage.readJson(sessionsFile, []);
  const session = sessions.find((item) => item.token === token);
  if (!session) {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }

  const admins = await storage.readJson(adminsFile, []);
  const admin = admins.find((item) => item.id === session.adminId);
  if (!admin) {
    return res.status(404).json({ error: 'Admin not found.' });
  }

  return res.json({ admin: { id: admin.id, name: admin.name, email: admin.email } });
}

async function getAdminData(req, res) {
  const data = await storage.readJson(adminDataFile, []);
  return res.json({ data });
}

async function addAdminData(req, res) {
  const { title, value } = req.body;
  if (!title || !value) {
    return res.status(400).json({ error: 'Title and value are required.' });
  }

  const data = await storage.readJson(adminDataFile, []);
  const newItem = {
    id: crypto.randomUUID(),
    title,
    value,
    createdAt: new Date().toISOString(),
  };
  data.push(newItem);
  await storage.writeJson(adminDataFile, data);
  return res.json({ message: 'Data saved successfully.', item: newItem });
}

async function deleteAdminData(req, res) {
  const { id } = req.params;
  const data = await storage.readJson(adminDataFile, []);
  const filtered = data.filter((item) => item.id !== id);
  await storage.writeJson(adminDataFile, filtered);
  return res.json({ message: 'Data deleted successfully.' });
}

module.exports = {
  registerAdmin,
  loginAdmin,
  getAdminMe,
  getAdminData,
  addAdminData,
  deleteAdminData,
};
