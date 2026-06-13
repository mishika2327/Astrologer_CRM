'use strict';

const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class Customer extends Model {}

Customer.init(
  {
    id: {
      type:          DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey:    true
    },

    fullName: {
      type:      DataTypes.STRING(150),
      allowNull: false,
      field:     'full_name',
      validate: {
        notEmpty: { msg: 'Full name is required.' },
        len:      { args: [2, 150], msg: 'Full name must be 2–150 characters.' }
      }
    },

    email: {
      type:      DataTypes.STRING(150),
      allowNull: true,
      unique:    { msg: 'This email already belongs to another customer.' },
      validate: {
        isEmail: { msg: 'Please enter a valid email address.' }
      }
    },

    phone: {
      type:      DataTypes.STRING(20),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Phone number is required.' },
        is:       { args: /^[+\d\s\-()]{7,20}$/, msg: 'Invalid phone number format.' }
      }
    },

    dateOfBirth: {
      type:      DataTypes.DATEONLY,
      allowNull: false,
      field:     'date_of_birth',
      validate: {
        isDate:  { msg: 'Please enter a valid date of birth.' },
        notNull: { msg: 'Date of birth is required.' }
      }
    },

    birthTime: {
      type:      DataTypes.TIME,
      allowNull: true,
      field:     'birth_time',
      comment:   'Local time of birth (HH:MM:SS)'
    },

    birthPlace: {
      type:      DataTypes.STRING(200),
      allowNull: true,
      field:     'birth_place',
      validate: {
        len: { args: [0, 200], msg: 'Birth place must not exceed 200 characters.' }
      }
    }
  },
  {
    sequelize,
    modelName:  'Customer',
    tableName:  'customers',
    timestamps: true,
    underscored: true
  }
);

module.exports = Customer;
