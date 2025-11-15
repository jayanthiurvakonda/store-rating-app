const app = require('./app');
const { sequelize } = require('./models');
require('dotenv').config();

const PORT = process.env.PORT || 4000;

(async ()=> {
  try {
    await sequelize.authenticate();
    console.log('DB connected');
    // Uncomment for first-run in dev to create tables from models:
    // await sequelize.sync({ alter: true });
    app.listen(PORT, ()=> console.log('Server listening on', PORT));
  } catch (err) {
    console.error('Unable to connect to DB:', err);
  }
})();
