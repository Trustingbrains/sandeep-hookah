const Db = require ('../Config/Db');
const {DataTypes} = require ('sequelize');


// Create User Table
const User = Db.define('User' ,{
    name :{
        type : DataTypes.STRING,
        allowNull: false,  // NULL not allowed
    },

    number : {
        type : DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type : DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    password: {
        type : DataTypes.STRING,
        allowNull: false,
    },
    address : {
        type : DataTypes.STRING,
        allowNull: true, // null allowed
    }

});

module.exports = User;
User.sync({alter:false})