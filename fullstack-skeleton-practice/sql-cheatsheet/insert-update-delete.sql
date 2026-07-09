-- INSERT
INSERT INTO vehicles (brand, model, status, year, branch_id)
VALUES ('Toyota', 'Camry', 'available', 2024, 1)
RETURNING *;

-- UPDATE
UPDATE vehicles
SET status = 'maintenance'
WHERE id = 1
RETURNING *;

-- DELETE
DELETE FROM vehicles
WHERE id = 1
RETURNING *;
