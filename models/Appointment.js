'use strict';

const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class Appointment extends Model {}

Appointment.init(
  {
    id: {
      type:          DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey:    true
    },

    customerId: {
      type:       DataTypes.INTEGER.UNSIGNED,
      allowNull:  false,
      field:      'customer_id',
      references: { model: 'customers', key: 'id' },
      onDelete:   'CASCADE',
      onUpdate:   'CASCADE',
      validate: {
        notNull: { msg: 'Customer is required.' }
      }
    },

    appointmentDate: {
      type:      DataTypes.DATEONLY,
      allowNull: false,
      field:     'appointment_date',
      validate: {
        isDate:  { msg: 'Please enter a valid appointment date.' },
        notNull: { msg: 'Appointment date is required.' }
      }
    },

    appointmentTime: {
      type:      DataTypes.TIME,
      allowNull: false,
      field:     'appointment_time',
      validate: {
        notNull: { msg: 'Appointment time is required.' }
      }
    },

    purpose: {
      type:      DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Purpose of appointment is required.' },
        len:      { args: [3, 255], msg: 'Purpose must be 3–255 characters.' }
      }
    },

    status: {
      type:         DataTypes.ENUM('pending', 'confirmed', 'completed', 'cancelled', 'rescheduled'),
      allowNull:    false,
      defaultValue: 'pending',
      validate: {
        isIn: {
          args: [['pending', 'confirmed', 'completed', 'cancelled', 'rescheduled']],
          msg:  'Invalid appointment status.'
        }
      }
    }
  },
  {
    sequelize,
    modelName:  'Appointment',
    tableName:  'appointments',
    timestamps: true,
    underscored: true
  }
);

module.exports = Appointment;
