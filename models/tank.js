//Import needed data types from Sequelize
const { DataTypes } = require('sequelize');
//Import Sequelize instance from config file
const sequelize = require('../config/database');

//Define 'Tank' model
const Tank = sequelize.define('Tank', {
  tankName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  country: {
    type: DataTypes.STRING,
    allowNull: true
  },
  yearIntroduced: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  armorThickness: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  mainArmament: {
    type: DataTypes.STRING,
    allowNull: true
  },
  crewSize: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  tankType: {
    type: DataTypes.STRING,
    allowNull: true
  },
  range: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  speed: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  historicalNotes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

module.exports = Tank;
