-- Insert sample cars
INSERT INTO cars (make, model, year, category_id, license_plate, color, fuel_type, transmission, seats, daily_rate, image_url, features) VALUES
-- Economy Cars
('Toyota', 'Corolla', 2023, 1, 'ECO001', 'White', 'gasoline', 'automatic', 5, 35.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging']),
('Nissan', 'Versa', 2022, 1, 'ECO002', 'Silver', 'gasoline', 'manual', 5, 32.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Radio']),
('Hyundai', 'Elantra', 2023, 1, 'ECO003', 'Blue', 'gasoline', 'automatic', 5, 38.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'Backup Camera']),

-- Compact Cars
('Honda', 'Civic', 2023, 2, 'COM001', 'Black', 'gasoline', 'automatic', 5, 45.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera']),
('Volkswagen', 'Jetta', 2022, 2, 'COM002', 'Red', 'gasoline', 'automatic', 5, 48.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'Sunroof']),

-- Mid-size Cars
('Toyota', 'Camry', 2023, 3, 'MID001', 'Gray', 'gasoline', 'automatic', 5, 65.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Lane Assist']),
('Honda', 'Accord', 2023, 3, 'MID002', 'White', 'hybrid', 'automatic', 5, 70.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Lane Assist', 'Adaptive Cruise']),
('Nissan', 'Altima', 2022, 3, 'MID003', 'Blue', 'gasoline', 'automatic', 5, 62.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera']),

-- Full-size Cars
('Chevrolet', 'Impala', 2022, 4, 'FUL001', 'Black', 'gasoline', 'automatic', 5, 85.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Heated Seats']),
('Ford', 'Taurus', 2021, 4, 'FUL002', 'Silver', 'gasoline', 'automatic', 5, 82.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera']),

-- Luxury Cars
('BMW', '3 Series', 2023, 5, 'LUX001', 'Black', 'gasoline', 'automatic', 5, 150.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Heated Seats', 'Leather Interior', 'Sunroof', 'GPS']),
('Mercedes-Benz', 'C-Class', 2023, 5, 'LUX002', 'White', 'gasoline', 'automatic', 5, 160.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Heated Seats', 'Leather Interior', 'Sunroof', 'GPS', 'Premium Sound']),
('Audi', 'A4', 2022, 5, 'LUX003', 'Gray', 'gasoline', 'automatic', 5, 155.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Heated Seats', 'Leather Interior', 'GPS']),

-- SUVs
('Toyota', 'RAV4', 2023, 6, 'SUV001', 'Blue', 'gasoline', 'automatic', 5, 95.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera', 'AWD', 'Roof Rails']),
('Honda', 'CR-V', 2023, 6, 'SUV002', 'White', 'gasoline', 'automatic', 5, 92.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera', 'AWD']),
('Ford', 'Explorer', 2022, 6, 'SUV003', 'Black', 'gasoline', 'automatic', 7, 110.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera', 'AWD', 'Third Row Seating']),

-- Vans
('Ford', 'Transit', 2022, 7, 'VAN001', 'White', 'gasoline', 'automatic', 12, 120.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera']),
('Chevrolet', 'Express', 2021, 7, 'VAN002', 'Gray', 'gasoline', 'automatic', 15, 125.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Radio']),

-- Sports Cars
('Ford', 'Mustang', 2023, 8, 'SPT001', 'Red', 'gasoline', 'manual', 4, 200.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Sport Mode', 'Premium Sound']),
('Chevrolet', 'Camaro', 2022, 8, 'SPT002', 'Yellow', 'gasoline', 'automatic', 4, 195.00, '/placeholder.svg?height=200&width=300', ARRAY['AC', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Sport Mode'])

ON CONFLICT (license_plate) DO NOTHING;
