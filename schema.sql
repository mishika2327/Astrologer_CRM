-- ============================================================
-- Astrologer CRM – MySQL Schema
-- Run this to create the database and tables manually.
-- Alternatively use: npm run db:sync
-- ============================================================

CREATE DATABASE IF NOT EXISTS astrologer_crm
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE astrologer_crm;

-- ── Users ─────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id           INT UNSIGNED     NOT NULL AUTO_INCREMENT,
  name         VARCHAR(100)     NOT NULL,
  email        VARCHAR(150)     NOT NULL,
  password     VARCHAR(255)     NOT NULL,
  role         ENUM('admin','astrologer','staff') NOT NULL DEFAULT 'staff',
  created_at   DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  UNIQUE KEY   uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Customers ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS customers (
  id            INT UNSIGNED   NOT NULL AUTO_INCREMENT,
  full_name     VARCHAR(150)   NOT NULL,
  email         VARCHAR(150)       NULL,
  phone         VARCHAR(20)    NOT NULL,
  date_of_birth DATE           NOT NULL,
  birth_time    TIME               NULL,
  birth_place   VARCHAR(200)       NULL,
  created_at    DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY   (id),
  UNIQUE KEY    uq_customers_email (email),
  INDEX         idx_customers_phone (phone),
  INDEX         idx_customers_name  (full_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Consultations ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS consultations (
  id                INT UNSIGNED   NOT NULL AUTO_INCREMENT,
  customer_id       INT UNSIGNED   NOT NULL,
  astrologer_name   VARCHAR(100)   NOT NULL,
  consultation_date DATE           NOT NULL,
  consultation_type ENUM(
    'natal_chart','transit','compatibility',
    'career','health','relationship','general','remedies'
  ) NOT NULL DEFAULT 'general',
  notes             TEXT               NULL,
  status            ENUM('scheduled','completed','cancelled','no_show')
                    NOT NULL DEFAULT 'scheduled',
  created_at        DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at        DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY       (id),
  INDEX             idx_consultations_customer  (customer_id),
  INDEX             idx_consultations_date      (consultation_date),
  CONSTRAINT fk_consultations_customer
    FOREIGN KEY (customer_id) REFERENCES customers (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Appointments ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS appointments (
  id                INT UNSIGNED   NOT NULL AUTO_INCREMENT,
  customer_id       INT UNSIGNED   NOT NULL,
  appointment_date  DATE           NOT NULL,
  appointment_time  TIME           NOT NULL,
  purpose           VARCHAR(255)   NOT NULL,
  status            ENUM('pending','confirmed','completed','cancelled','rescheduled')
                    NOT NULL DEFAULT 'pending',
  created_at        DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at        DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY       (id),
  INDEX             idx_appointments_customer (customer_id),
  INDEX             idx_appointments_date     (appointment_date),
  CONSTRAINT fk_appointments_customer
    FOREIGN KEY (customer_id) REFERENCES customers (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Gemstones ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS gemstones (
  id            INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  gemstone_name VARCHAR(100)  NOT NULL,
  zodiac_sign   ENUM(
    'Aries','Taurus','Gemini','Cancer','Leo','Virgo',
    'Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'
  ) NOT NULL,
  benefits      TEXT              NULL,
  price_range   VARCHAR(50)       NULL,
  created_at    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY   (id),
  INDEX         idx_gemstones_zodiac (zodiac_sign)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
