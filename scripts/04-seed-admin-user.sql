-- Insert admin user (password: admin123)
INSERT INTO users (username, full_name, email, password_hash, role, phone) VALUES
('admin', 'System Administrator', 'admin@carrentalpro.com', '$2b$10$rQZ8kqXvJ5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5', 'admin', '+234-902-124-2234')
ON CONFLICT (username) DO NOTHING;

-- Insert sample regular users
INSERT INTO users (username, full_name, email, password_hash, role, phone, driver_license) VALUES
('john_doe', 'John Doe', 'john@example.com', '$2b$10$rQZ8kqXvJ5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5', 'user', '+234-801-123-4567', 'DL123456789'),
('jane_smith', 'Jane Smith', 'jane@example.com', '$2b$10$rQZ8kqXvJ5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5', 'user', '+234-802-987-6543', 'DL987654321'),
('mike_johnson', 'Mike Johnson', 'mike@example.com', '$2b$10$rQZ8kqXvJ5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5', 'user', '+234-803-456-7890', 'DL456789123')
ON CONFLICT (username) DO NOTHING;
