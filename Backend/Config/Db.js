const { Sequelize } = require('sequelize');

const Db = new Sequelize('Hookah', 'root', 'Sandeep1234', {
    host: 'localhost',
    dialect: 'mysql',
});

 Db.authenticate()
  .then(() => console.log("✅ MySQL Connected"))
  .catch((err) => console.error("❌ DB Connection Error:", err));

module.exports = Db;
