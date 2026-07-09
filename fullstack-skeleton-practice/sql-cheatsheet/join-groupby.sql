-- JOIN vehicles with branches
SELECT
  v.id,
  v.brand,
  v.model,
  v.status,
  b.name AS branch_name
FROM vehicles v
LEFT JOIN branches b ON v.branch_id = b.id;

-- Count vehicles by status
SELECT
  status,
  COUNT(*) AS total
FROM vehicles
GROUP BY status
ORDER BY status;

-- Count vehicles by brand
SELECT
  brand,
  COUNT(*) AS total
FROM vehicles
GROUP BY brand
ORDER BY total DESC;

-- HAVING: show brands with at least 2 vehicles
SELECT
  brand,
  COUNT(*) AS total
FROM vehicles
GROUP BY brand
HAVING COUNT(*) >= 2;

-- Count vehicles by branch
SELECT
  b.name AS branch_name,
  COUNT(v.id) AS total
FROM branches b
LEFT JOIN vehicles v ON v.branch_id = b.id
GROUP BY b.name
ORDER BY total DESC;
