'use strict';

const { Customer, Consultation, Appointment, Gemstone } = require('../models');
const { Op } = require('sequelize');

// ── GET /dashboard ────────────────────────────────────────────────────────────
exports.getDashboard = async (req, res, next) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    const [
      totalCustomers,
      totalConsultations,
      totalAppointments,
      totalGemstones,
      todaysAppointments,
      recentConsultations,
      pendingAppointments
    ] = await Promise.all([
      Customer.count(),
      Consultation.count(),
      Appointment.count(),
      Gemstone.count(),

      // Today's appointments
      Appointment.findAll({
        where:   { appointmentDate: today, status: { [Op.notIn]: ['cancelled'] } },
        include: [{ association: 'customer', attributes: ['fullName', 'phone'] }],
        order:   [['appointmentTime', 'ASC']],
        limit:   10
      }),

      // Last 5 consultations
      Consultation.findAll({
        include: [{ association: 'customer', attributes: ['fullName'] }],
        order:   [['createdAt', 'DESC']],
        limit:   5
      }),

      // Pending appointments count
      Appointment.count({ where: { status: 'pending' } })
    ]);

    res.render('dashboard/index', {
      title: 'Dashboard',
      stats: { totalCustomers, totalConsultations, totalAppointments, totalGemstones, pendingAppointments },
      todaysAppointments,
      recentConsultations
    });
  } catch (err) {
    next(err);
  }
};
