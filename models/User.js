'use strict';

const { DataTypes, Model } = require('sequelize');
const bcrypt = require('bcrypt');
const { sequelize } = require('../config/database');

class User extends Model {
  // ── Instance method: verify password ────────────────────────────────────
  async validatePassword(plainText) {
    return bcrypt.compare(plainText, this.password);
  }

  // ── Instance method: safe representation (no password) ──────────────────
  toSafeObject() {
    const { id, name, email, role, createdAt } = this;
    return { id, name, email, role, createdAt };
  }
}

User.init(
  {
    id: {
      type:          DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey:    true
    },

    name: {
      type:      DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Name is required.' },
        len:      { args: [2, 100], msg: 'Name must be 2–100 characters.' }
      }
    },

    email: {
      type:      DataTypes.STRING(150),
      allowNull: false,
      unique:    { msg: 'This email is already registered.' },
      validate: {
        isEmail:  { msg: 'Please enter a valid email address.' },
        notEmpty: { msg: 'Email is required.' }
      }
    },

    password: {
      type:      DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Password is required.' },
        len:      { args: [6, 255], msg: 'Password must be at least 6 characters.' }
      }
    },

    role: {
      type:         DataTypes.ENUM('admin', 'astrologer', 'staff'),
      allowNull:    false,
      defaultValue: 'staff',
      validate: {
        isIn: { args: [['admin', 'astrologer', 'staff']], msg: 'Invalid role.' }
      }
    }
  },
  {
    sequelize,
    modelName:  'User',
    tableName:  'users',
    timestamps: true,
    underscored: true,

    // ── Hooks ──────────────────────────────────────────────────────────────
    hooks: {
      beforeCreate: async (user) => {
        if (user.password) {
          user.password = await bcrypt.hash(user.password, 12);
        }
      },
      beforeUpdate: async (user) => {
        if (user.changed('password')) {
          user.password = await bcrypt.hash(user.password, 12);
        }
      }
    },

    // ── Default scope: never return password ──────────────────────────────
    defaultScope: {
      attributes: { exclude: ['password'] }
    },
    scopes: {
      withPassword: { attributes: {} } // include everything
    }
  }
);

module.exports = User;
