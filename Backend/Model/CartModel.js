// models/Cart.js
const Db = require('../Config/Db');
const { DataTypes } = require('sequelize');
const Product = require('./ProductModel');

const Cart = Db.define('Cart', {
  user_id: {
    type: DataTypes.STRING,  // okay if you store user UUID as string
    allowNull: false,
  },
  product_id: {
    type: DataTypes.INTEGER,   // 🔥 change from STRING → INTEGER
    allowNull: false,
    references: {
      model: Product,          // FK reference
      key: 'id',
    },
  },
  quintity: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

// Association
Cart.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });

module.exports = Cart;
Cart.sync({ alter: false });
