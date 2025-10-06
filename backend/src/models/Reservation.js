import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

export const Reservation = sequelize.define(
  'Reservation',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true },
    betriebId: { type: DataTypes.INTEGER, allowNull: false },
    reservationAt: { type: DataTypes.TEXT, allowNull: false },
    groupSize: { type: DataTypes.INTEGER, allowNull: false },
  },
  {
    tableName: 'Reservations',
    timestamps: false,
  }
);
