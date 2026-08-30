const { Sequelize } = require('sequelize');

const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect: 'postgres',
      logging: false,
      pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
      }
    })
  : new Sequelize('taskdb', 'postgres', 'admin', {
      host: 'postgres',
      port: 5432,
      dialect: 'postgres',
      logging: false
    });

module.exports = sequelize;