export const TARIFF_SLABS = [
  { upto: 50, rate: 3.95 },      // Life Line up to 50 units
  { upto: 100, rate: 7.74 },     // Life Line 51-100 units
  { upto: 200, rate: 10.54 },    // Protected 1-100 / 101-200
  { upto: 300, rate: 13.01 },    // Protected 201-300
  { upto: 400, rate: 27.14 },    // Unprotected 1-300 (approx)
  { upto: 500, rate: 36.46 },    // Unprotected 301-400
  { upto: 600, rate: 38.95 },    // Unprotected 401-500
  { upto: 700, rate: 40.22 },    // Unprotected 501-600
  { upto: Infinity, rate: 47.20 }, // Unprotected 700+
];