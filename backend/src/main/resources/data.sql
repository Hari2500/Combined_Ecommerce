-- 👤 Users (passwords must be encoded if Spring Security is used)
INSERT INTO users (id, name, email, password, role) VALUES
(1, 'Admin User', 'admin@example.com', '{noop}admin123', 'ADMIN'),
(2, 'John Doe', 'john@example.com', '{noop}password123', 'USER'),
(3, 'Jane Smith', 'jane@example.com', '{noop}password123', 'USER');

-- 🛒 Products
INSERT INTO product (id, name, description, price, stock) VALUES
(1, 'Laptop', 'High performance laptop', 75000, 10),
(2, 'Smartphone', 'Latest Android smartphone', 30000, 15),
(3, 'Headphones', 'Noise cancelling headphones', 5000, 20),
(4, 'Keyboard', 'Mechanical keyboard', 2500, 30),
(5, 'Monitor', '24-inch Full HD Monitor', 12000, 8);
