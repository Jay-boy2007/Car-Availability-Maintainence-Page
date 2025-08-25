-- Insert car categories
INSERT INTO car_categories (name, description, base_price_per_day) VALUES
('Economy', 'Fuel-efficient and budget-friendly vehicles perfect for city driving', 35.00),
('Compact', 'Small cars that are easy to park and maneuver in urban areas', 45.00),
('Mid-size', 'Comfortable vehicles with good balance of space and efficiency', 65.00),
('Full-size', 'Spacious cars ideal for longer trips and family travel', 85.00),
('Luxury', 'Premium vehicles with high-end features and superior comfort', 150.00),
('SUV', 'Sport utility vehicles perfect for adventure and family trips', 95.00),
('Van', 'Large vehicles ideal for group travel and cargo transport', 120.00),
('Sports', 'High-performance vehicles for an exciting driving experience', 200.00)
ON CONFLICT DO NOTHING;
