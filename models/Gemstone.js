'use strict';

const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class Gemstone extends Model {}

Gemstone.init(
  {
    id: {
      type:          DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey:    true
    },

    gemstoneName: {
      type:      DataTypes.STRING(100),
      allowNull: false,
      field:     'gemstone_name',
      validate: {
        notEmpty: { msg: 'Gemstone name is required.' },
        len:      { args: [2, 100], msg: 'Gemstone name must be 2–100 characters.' }
      }
    },

    zodiacSign: {
      type:      DataTypes.ENUM(
        'Aries','Taurus','Gemini','Cancer','Leo','Virgo',
        'Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'
      ),
      allowNull: false,
      field:     'zodiac_sign',
      validate: {
        isIn: {
          args: [['Aries','Taurus','Gemini','Cancer','Leo','Virgo',
                  'Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces']],
          msg:  'Invalid zodiac sign.'
        }
      }
    },

    benefits: {
      type:      DataTypes.TEXT,
      allowNull: true,
      comment:   'Astrological/health benefits of this gemstone'
    },

    priceRange: {
      type:      DataTypes.STRING(50),
      allowNull: true,
      field:     'price_range',
      comment:   'e.g. "₹500 – ₹5,000 per carat"',
      validate: {
        len: { args: [0, 50], msg: 'Price range must not exceed 50 characters.' }
      }
    }
  },
  {
    sequelize,
    modelName:  'Gemstone',
    tableName:  'gemstones',
    timestamps: true,
    underscored: true
  }
);

module.exports = Gemstone;
