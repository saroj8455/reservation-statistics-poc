import { Router } from 'express';
import { sequelize } from '../models/index.js';

const router = Router();

// GET /api/stats/overview?betriebId=1&from=YYYY-MM-DD&to=YYYY-MM-DD
router.get('/overview', async (req, res) => {
  try {
    const { betriebId, from, to } = req.query;
    if (!betriebId || !from || !to) {
      return res
        .status(400)
        .json({ message: 'betriebId, from, to are required (YYYY-MM-DD)' });
    }

    const [weekdayRows] = await sequelize.query(
      `SELECT
CAST(strftime('%w', reservationAt) AS INTEGER) AS weekday,
COUNT(*) AS reservationCount,
ROUND(AVG(groupSize), 2) AS avgGroupSize
FROM Reservations
WHERE betriebId = :bid
AND datetime(reservationAt) BETWEEN datetime(:from || ' 00:00:00') AND datetime(:to || ' 23:59:59')
GROUP BY weekday
ORDER BY weekday;`,
      { replacements: { bid: betriebId, from, to } }
    );

    const [bucketRows] = await sequelize.query(
      `SELECT
CAST(strftime('%w', reservationAt) AS INTEGER) AS weekday,
CASE
WHEN groupSize BETWEEN 1 AND 2 THEN '1-2'
WHEN groupSize BETWEEN 3 AND 4 THEN '3-4'
WHEN groupSize BETWEEN 5 AND 6 THEN '5-6'
WHEN groupSize BETWEEN 7 AND 8 THEN '7-8'
ELSE '9+'
END AS bucket,
COUNT(*) AS count
FROM Reservations
WHERE betriebId = :bid
AND datetime(reservationAt) BETWEEN datetime(:from || ' 00:00:00') AND datetime(:to || ' 23:59:59')
GROUP BY weekday, bucket
ORDER BY weekday;`,
      { replacements: { bid: betriebId, from, to } }
    );

    return res.json({ weekdays: weekdayRows, buckets: bucketRows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

export default router;
