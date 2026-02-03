const Sequelize = require('sequelize');
const Database = require('../config/Database');

const { DataTypes } = Sequelize;

const Product = Database.define('products', {
    product_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    product_name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    product_stok: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    product_price: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

Database.sync().then(() => {
    console.log('Berhasil membuat table products!');
}).catch((error) => {
    console.log("Gagal membuat table products : ", error);
});

module.exports = Product;