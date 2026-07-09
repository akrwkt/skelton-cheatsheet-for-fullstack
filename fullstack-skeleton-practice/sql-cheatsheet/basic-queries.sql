-- SELECT all
SELECT *
FROM vehicles;

-- SELECT specific columns
SELECT id, brand, model, status
FROM vehicles;

-- WHERE filter
SELECT *
FROM vehicles
WHERE status = 'available';

-- Multiple filters
SELECT *
FROM vehicles
WHERE brand = 'Toyota'
  AND status = 'available';

-- IN filter
SELECT *
FROM vehicles
WHERE status IN ('available', 'maintenance');

-- Text search in PostgreSQL
SELECT *
FROM vehicles
WHERE model ILIKE '%camry%';

-- ORDER BY
SELECT *
FROM vehicles
ORDER BY year DESC;

-- LIMIT
SELECT *
FROM vehicles
ORDER BY id
LIMIT 5;
