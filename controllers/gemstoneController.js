'use strict';

const { Gemstone } = require('../models');

const ZODIAC_SIGNS = [
  'Aries','Taurus','Gemini','Cancer','Leo','Virgo',
  'Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'
];

// ── GET /gemstones ────────────────────────────────────────────────────────────
exports.index = async (req, res, next) => {
  try {
    const zodiac   = req.query.zodiac || '';
    const where    = zodiac ? { zodiacSign: zodiac } : {};

    const gemstones = await Gemstone.findAll({
      where,
      order: [['zodiacSign', 'ASC'], ['gemstoneName', 'ASC']]
    });

    res.render('gemstones/index', { title: 'Gemstone Catalogue', gemstones, ZODIAC_SIGNS, filterZodiac: zodiac });
  } catch (err) { next(err); }
};

// ── GET /gemstones/new ────────────────────────────────────────────────────────
exports.create = (req, res) => {
  res.render('gemstones/form', { title: 'Add Gemstone', gemstone: null, ZODIAC_SIGNS });
};

// ── POST /gemstones ───────────────────────────────────────────────────────────
exports.store = async (req, res, next) => {
  try {
    const { gemstoneName, zodiacSign, benefits, priceRange } = req.body;
    await Gemstone.create({ gemstoneName, zodiacSign, benefits, priceRange });
    req.flash('success', `Gemstone "${gemstoneName}" added.`);
    return res.redirect('/gemstones');
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      req.flash('error', err.errors.map(e => e.message).join(' | '));
      return res.redirect('/gemstones/new');
    }
    next(err);
  }
};

// ── GET /gemstones/:id ────────────────────────────────────────────────────────
exports.show = async (req, res, next) => {
  try {
    const gemstone = await Gemstone.findByPk(req.params.id);
    if (!gemstone) { req.flash('error', 'Gemstone not found.'); return res.redirect('/gemstones'); }
    res.render('gemstones/show', { title: gemstone.gemstoneName, gemstone });
  } catch (err) { next(err); }
};

// ── GET /gemstones/:id/edit ───────────────────────────────────────────────────
exports.edit = async (req, res, next) => {
  try {
    const gemstone = await Gemstone.findByPk(req.params.id);
    if (!gemstone) { req.flash('error', 'Gemstone not found.'); return res.redirect('/gemstones'); }
    res.render('gemstones/form', { title: 'Edit Gemstone', gemstone, ZODIAC_SIGNS });
  } catch (err) { next(err); }
};

// ── PUT /gemstones/:id ────────────────────────────────────────────────────────
exports.update = async (req, res, next) => {
  try {
    const gemstone = await Gemstone.findByPk(req.params.id);
    if (!gemstone) { req.flash('error', 'Gemstone not found.'); return res.redirect('/gemstones'); }

    const { gemstoneName, zodiacSign, benefits, priceRange } = req.body;
    await gemstone.update({ gemstoneName, zodiacSign, benefits, priceRange });

    req.flash('success', 'Gemstone updated.');
    return res.redirect(`/gemstones/${gemstone.id}`);
  } catch (err) { next(err); }
};

// ── DELETE /gemstones/:id ─────────────────────────────────────────────────────
exports.destroy = async (req, res, next) => {
  try {
    const gemstone = await Gemstone.findByPk(req.params.id);
    if (!gemstone) { req.flash('error', 'Gemstone not found.'); return res.redirect('/gemstones'); }
    const name = gemstone.gemstoneName;
    await gemstone.destroy();
    req.flash('success', `Gemstone "${name}" deleted.`);
    return res.redirect('/gemstones');
  } catch (err) { next(err); }
};
