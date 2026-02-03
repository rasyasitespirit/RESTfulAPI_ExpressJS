const Sequelize = require('sequelize');

const Database = new Sequelize('node-restful', 'root', '', {
    dialect: 'mysql',
    host: 'localhost'
});

Database.sync().then(() => {
    console.log('Berhasil terhubung ke database node-restful!');
}).catch((error) => {
    console.error('Gagal terhubung ke database node-restful : ', error);
});

module.exports = Database;