const Sequelize = require('sequelize');
const Database = require('../config/Database');

const { DataTypes } = Sequelize;

const ProductCategory = Database.define('product_categories', {
    category_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    category_name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    category_description: {
        type: DataTypes.TEXT,
        allowNull: true
    }
});

Database.sync().then(() => {
    console.log('Berhasil membuat table product_categories!');
}).catch((error) => {
    console.log("Gagal membuat table product_categories : ", error);
});

module.exports = ProductCategory;
