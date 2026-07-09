DROP TABLE IF EXISTS vehicles;
DROP TABLE IF EXISTS branches;

CREATE TABLE branches (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  location VARCHAR(100)
);

CREATE TABLE vehicles (
  id SERIAL PRIMARY KEY,
  brand VARCHAR(50) NOT NULL,
  model VARCHAR(100) NOT NULL,
  status VARCHAR(30) NOT NULL,
  year INT,
  branch_id INT REFERENCES branches(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO branches (name, location)
VALUES
('Bangbo Branch', 'Samut Prakan'),
('Bangkok Branch', 'Bangkok');

INSERT INTO vehicles (brand, model, status, year, branch_id)
VALUES
('Toyota', 'Corolla Cross', 'available', 2024, 1),
('Toyota', 'Camry', 'maintenance', 2023, 1),
('Toyota', 'Yaris Ativ', 'sold', 2024, 2),
('Honda', 'Civic', 'available', 2022, 2);
