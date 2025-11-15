const { User, Store, Rating, sequelize, Op } = require('../models');
const bcrypt = require('bcrypt');

async function addUser(req, res) {
  try {
    const { name, email, address, password, role } = req.body;
    if (!name || name.length < 20 || name.length > 60) return res.status(400).json({ message: 'Name length invalid' });
    if (!password) return res.status(400).json({ message: 'Password required' });

    const hashed = await bcrypt.hash(password, 10);
    const u = await User.create({ name, email, address, password: hashed, role: role || 'user' });
    res.status(201).json({ id: u.id, email: u.email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function addStore(req, res) {
  try {
    const { name, email, address, owner_id } = req.body;
    const s = await Store.create({ name, email, address, owner_id: owner_id || null });
    res.status(201).json(s);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function dashboardCounts(req, res) {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function getUsers(req, res) {
  try {
    const { name, email, address, role } = req.query;
    const where = {};
    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (email) where.email = { [Op.iLike]: `%${email}%` };
    if (address) where.address = { [Op.iLike]: `%${address}%` };
    if (role) where.role = role;
    const users = await User.findAll({ where, attributes: ['id','name','email','address','role']});
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function getStores(req, res) {
  try {
    const stores = await sequelize.query(
      `SELECT s.id, s.name, s.email, s.address, s.owner_id, COALESCE(AVG(r.rating),0) as avg_rating
       FROM stores s LEFT JOIN ratings r ON s.id = r.store_id
       GROUP BY s.id ORDER BY s.name ASC;`,
      { type: sequelize.QueryTypes.SELECT }
    );
    res.json(stores);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { addUser, addStore, dashboardCounts, getUsers, getStores };
