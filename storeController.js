const { Store, Rating, sequelize } = require('../models');

async function listStores(req, res) {
  try {
    const { name, address } = req.query;
    const userId = req.user?.id || null;

    const whereClauses = [];
    const replacements = {};
    if (name) { whereClauses.push(`s.name ILIKE :name`); replacements.name = `%${name}%`; }
    if (address) { whereClauses.push(`s.address ILIKE :address`); replacements.address = `%${address}%`; }
    const whereSql = whereClauses.length ? 'WHERE ' + whereClauses.join(' AND ') : '';

    const query = `
      SELECT s.id, s.name, s.address, s.email,
        COALESCE(avg_sub.avg_rating,0) as overall_rating,
        ur.user_rating
      FROM stores s
      LEFT JOIN (
        SELECT store_id, AVG(rating) as avg_rating FROM ratings GROUP BY store_id
      ) avg_sub ON avg_sub.store_id = s.id
      LEFT JOIN (
        SELECT store_id, rating as user_rating FROM ratings WHERE user_id = :userId
      ) ur ON ur.store_id = s.id
      ${whereSql}
      ORDER BY s.name ASC;
    `;

    const rows = await sequelize.query(query, { replacements: { ...replacements, userId }, type: sequelize.QueryTypes.SELECT });
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { listStores };
