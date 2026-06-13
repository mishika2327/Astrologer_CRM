'use strict';

const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class Consultation extends Model {}

Consultation.init(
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

    astrologerName: {
      type:      DataTypes.STRING(100),
      allowNull: false,
      field:     'astrologer_name',
      validate: {
        notEmpty: { msg: 'Astrologer name is required.' }
      }
    },

    consultationDate: {
      type:      DataTypes.DATEONLY,
      allowNull: false,
      field:     'consultation_date',
      validate: {
        isDate:  { msg: 'Please enter a valid consultation date.' },
        notNull: { msg: 'Consultation date is required.' }
      }
    },

    consultationType: {
      type:      DataTypes.ENUM(
        'natal_chart',
        'transit',
        'compatibility',
        'career',
        'health',
        'relationship',
        'general',
        'remedies'
      ),
      allowNull:    false,
      defaultValue: 'general',
      field:        'consultation_type',
      validate: {
        isIn: {
          args: [['natal_chart','transit','compatibility','career','health','relationship','general','remedies']],
          msg:  'Invalid consultation type.'
        }
      }
    },

    notes: {
      type:      DataTypes.TEXT,
      allowNull: true
    },

    status: {
      type:         DataTypes.ENUM('scheduled', 'completed', 'cancelled', 'no_show'),
      allowNull:    false,
      defaultValue: 'scheduled',
      validate: {
        isIn: {
          args: [['scheduled', 'completed', 'cancelled', 'no_show']],
          msg:  'Invalid status value.'
        }
      }
    }
  },
  {
    sequelize,
    modelName:  'Consultation',
    tableName:  'consultations',
    timestamps: true,
    underscored: true
  }
);

module.exports = Consultation;
