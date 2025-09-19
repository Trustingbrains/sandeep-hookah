const Db = require('../Config/Db');
const { DataTypes } = require('sequelize');

// Create Product Table
const Product = Db.define('Product', {
    product_name: {
        type: DataTypes.STRING,
        allowNull: false,  // NULL not allowed
    },
    price: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    image: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    discount: {
        type: DataTypes.INTEGER,
        allowNull: true, // NULL allowed
    },
    size: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    rating: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    description : {
        type : DataTypes.STRING,
        allowNull: false,
    },
});

module.exports = Product;
Product.sync({ alter: false });
