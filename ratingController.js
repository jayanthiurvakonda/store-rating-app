const { Rating } = require('../models');

async function submitRating(req, res) {
  try {
    const userId = req.user.id;
    const { store_id, rating } = req.body;
    if (!store_id || rating === undefined) return res.status(400).json({ message: 'store_id and rating required' });
    const rVal = parseInt(rating, 10);
    if (rVal < 1 || rVal > 5) return res.status(400).json({ message: 'rating must be 1-5' });

    const existing = await Rating.findOne({ where: { user_id: userId, store_id }});
    if (existing) {
      existing.rating = rVal;
      await existing.save();
      return res.json({ message: 'Rating updated' });
    } else {
      await Rating.create({ user_id: userId, store_id, rating: rVal });
      return res.status(201).json({ message: 'Rating submitted' });
    }
  } catch (err) {
    console.error(err);
    if (err.name === 'SequelizeUniqueConstraintError') return res.status(400).json({ message: 'One rating per user per store' });
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { submitRating };
