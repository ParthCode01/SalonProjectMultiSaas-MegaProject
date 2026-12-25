-- Sample Data for Saloon Management System
-- Passwords are BCrypt encoded for "password123"

-- Insert Tenants (Salons)
INSERT INTO tenant (name, email, contact, address) VALUES
('Glamour Studio', 'contact@glamourstudio.com', '9876543210', '123 Main Street, Downtown, Mumbai'),
('Elite Cuts', 'info@elitecuts.com', '9876543211', '456 Fashion Avenue, Bandra, Mumbai'),
('Style Hub', 'hello@stylehub.com', '9876543212', '789 Beauty Lane, Andheri, Mumbai'),
('The Salon', 'booking@thesalon.com', '9876543213', '321 Trendy Road, Juhu, Mumbai'),
('Chic Looks', 'team@chiclooks.com', '9876543214', '654 Style Street, Powai, Mumbai'),
('Beauty Bliss', 'info@beautybliss.com', '9876543215', '987 Glow Avenue, Thane, Mumbai'),
('Hair Studio', 'contact@hairstudio.com', '9876543216', '159 Hair Road, Navi Mumbai, Mumbai'),
('Perfect Look', 'booking@perfectlook.com', '9876543217', '357 Beauty Blvd, Pune, Pune');

-- Insert Users (Salon Owners - ROLE_OWNER)
-- Password: password123 (BCrypt encoded)
INSERT INTO user (email, name, password, contact, role, tenant_id) VALUES
('owner@glamourstudio.com', 'Rajesh Kumar', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543220', 'ROLE_OWNER', 1),
('owner@elitecuts.com', 'Priya Sharma', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543221', 'ROLE_OWNER', 2),
('owner@stylehub.com', 'Amit Patel', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543222', 'ROLE_OWNER', 3),
('owner@thesalon.com', 'Sneha Reddy', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543223', 'ROLE_OWNER', 4),
('owner@chiclooks.com', 'Vikram Singh', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543224', 'ROLE_OWNER', 5),
('owner@beautybliss.com', 'Neha Gupta', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543225', 'ROLE_OWNER', 6),
('owner@hairstudio.com', 'Rahul Mehta', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543226', 'ROLE_OWNER', 7),
('owner@perfectlook.com', 'Anjali Desai', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543227', 'ROLE_OWNER', 8);

-- Insert Stylists (Users with ROLE_STYLIST)
INSERT INTO user (email, name, password, contact, role, tenant_id) VALUES
('stylist1@glamourstudio.com', 'Arjun Verma', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543230', 'ROLE_STYLIST', 1),
('stylist2@glamourstudio.com', 'Kavita Joshi', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543231', 'ROLE_STYLIST', 1),
('stylist1@elitecuts.com', 'Deepak Nair', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543232', 'ROLE_STYLIST', 2),
('stylist2@elitecuts.com', 'Pooja Krishnan', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543233', 'ROLE_STYLIST', 2),
('stylist1@stylehub.com', 'Manoj Iyer', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543234', 'ROLE_STYLIST', 3),
('stylist2@stylehub.com', 'Divya Menon', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543235', 'ROLE_STYLIST', 3),
('stylist1@thesalon.com', 'Suresh Rao', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543236', 'ROLE_STYLIST', 4),
('stylist2@thesalon.com', 'Lakshmi Pillai', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543237', 'ROLE_STYLIST', 4),
('stylist1@chiclooks.com', 'Karan Bedi', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543238', 'ROLE_STYLIST', 5),
('stylist2@chiclooks.com', 'Riya Chatterjee', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543239', 'ROLE_STYLIST', 5),
('stylist1@beautybliss.com', 'Vikas Kapoor', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543240', 'ROLE_STYLIST', 6),
('stylist2@beautybliss.com', 'Simran Kaur', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543241', 'ROLE_STYLIST', 6),
('stylist1@hairstudio.com', 'Arun Saxena', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543242', 'ROLE_STYLIST', 7),
('stylist2@hairstudio.com', 'Meera Das', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543243', 'ROLE_STYLIST', 7),
('stylist1@perfectlook.com', 'Rohit Bansal', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543244', 'ROLE_STYLIST', 8),
('stylist2@perfectlook.com', 'Tanya Sharma', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543245', 'ROLE_STYLIST', 8);

-- Insert Stylist Details
INSERT INTO stylist (name, contact, user_id, tenant_id, work_start_time, work_end_time) VALUES
('Arjun Verma', '9876543230', 9, 1, '09:00:00', '19:00:00'),
('Kavita Joshi', '9876543231', 10, 1, '10:00:00', '20:00:00'),
('Deepak Nair', '9876543232', 11, 2, '09:00:00', '18:00:00'),
('Pooja Krishnan', '9876543233', 12, 2, '10:00:00', '19:00:00'),
('Manoj Iyer', '9876543234', 13, 3, '09:30:00', '19:30:00'),
('Divya Menon', '9876543235', 14, 3, '10:00:00', '20:00:00'),
('Suresh Rao', '9876543236', 15, 4, '09:00:00', '18:00:00'),
('Lakshmi Pillai', '9876543237', 16, 4, '10:00:00', '19:00:00'),
('Karan Bedi', '9876543238', 17, 5, '09:00:00', '20:00:00'),
('Riya Chatterjee', '9876543239', 18, 5, '10:30:00', '20:30:00'),
('Vikas Kapoor', '9876543240', 19, 6, '09:00:00', '18:00:00'),
('Simran Kaur', '9876543241', 20, 6, '10:00:00', '19:00:00'),
('Arun Saxena', '9876543242', 21, 7, '09:30:00', '19:30:00'),
('Meera Das', '9876543243', 22, 7, '10:00:00', '20:00:00'),
('Rohit Bansal', '9876543244', 23, 8, '09:00:00', '18:00:00'),
('Tanya Sharma', '9876543245', 24, 8, '10:00:00', '19:00:00');

-- Insert Treatments for each salon
-- Glamour Studio
INSERT INTO treatment (name, duration_minutes, price, description, tenant_id) VALUES
('Classic Haircut', 30, 500.00, 'Professional haircut with wash and styling', 1),
('Hair Coloring', 90, 2500.00, 'Full hair coloring with premium products', 1),
('Keratin Treatment', 120, 4500.00, 'Smoothing treatment for frizz-free hair', 1),
('Hair Spa', 45, 800.00, 'Deep conditioning hair spa treatment', 1),
('Beard Grooming', 20, 300.00, 'Beard trim and styling', 1),
('Blow Dry', 30, 400.00, 'Professional blow dry and styling', 1);

-- Elite Cuts
INSERT INTO treatment (name, duration_minutes, price, description, tenant_id) VALUES
('Premium Haircut', 35, 600.00, 'Luxury haircut with consultation', 2),
('Beard Trim', 15, 250.00, 'Precision beard trimming', 2),
('Hot Towel Shave', 25, 400.00, 'Traditional hot towel shave', 2),
('Hair Highlights', 60, 2000.00, 'Partial highlights for dimension', 2),
('Scalp Massage', 20, 350.00, 'Relaxing scalp massage', 2),
('Hair Mask', 30, 500.00, 'Intensive hair mask treatment', 2);

-- Style Hub
INSERT INTO treatment (name, duration_minutes, price, description, tenant_id) VALUES
('Designer Cut', 40, 700.00, 'Trendy designer haircut', 3),
('Hair Perming', 90, 3000.00, 'Professional hair perming service', 3),
('Root Touch-up', 45, 1200.00, 'Root color touch-up', 3),
('Hair Treatment', 60, 1000.00, 'Intensive repair treatment', 3),
('Styling', 25, 450.00, 'Event hair styling', 3),
('Deep Conditioning', 35, 600.00, 'Deep conditioning therapy', 3);

-- The Salon
INSERT INTO treatment (name, duration_minutes, price, description, tenant_id) VALUES
('Signature Cut', 45, 800.00, 'Signature salon haircut', 4),
('Full Color', 120, 3500.00, 'Complete hair color transformation', 4),
('Hair Spa Premium', 60, 1200.00, 'Premium hair spa experience', 4),
('Facial Grooming', 30, 500.00, 'Complete facial grooming', 4),
('Texture Treatment', 90, 2800.00, 'Hair texture enhancement', 4),
('Blowout', 35, 550.00, 'Professional blowout', 4);

-- Chic Looks
INSERT INTO treatment (name, duration_minutes, price, description, tenant_id) VALUES
('Trendy Cut', 35, 650.00, 'Latest trend haircut', 5),
('Balayage', 120, 4000.00, 'Hand-painted balayage highlights', 5),
('Keratin Smooth', 100, 4200.00, 'Keratin smoothing treatment', 5),
('Hair Repair', 50, 900.00, 'Damaged hair repair treatment', 5),
('Beard Sculpting', 25, 350.00, 'Beard sculpting and shaping', 5),
('Gloss Treatment', 30, 700.00, 'Hair gloss for shine', 5);

-- Beauty Bliss
INSERT INTO treatment (name, duration_minutes, price, description, tenant_id) VALUES
('Executive Cut', 40, 750.00, 'Executive styling haircut', 6),
('Head Massage', 20, 300.00, 'Stress-relieving head massage', 6),
('Hair Coloring Basic', 60, 1800.00, 'Basic single-process color', 6),
('Hair Spa Classic', 45, 700.00, 'Classic hair spa treatment', 6),
('Beard Design', 20, 280.00, 'Custom beard design', 6),
('Protein Treatment', 40, 850.00, 'Protein-rich hair treatment', 6);

-- Hair Studio
INSERT INTO treatment (name, duration_minutes, price, description, tenant_id) VALUES
('Creative Cut', 45, 850.00, 'Creative and artistic haircut', 7),
('Ombre', 100, 3200.00, 'Ombre hair coloring', 7),
('Smoothening', 90, 3800.00, 'Hair smoothening treatment', 7),
('Scalp Treatment', 30, 450.00, 'Scalp health treatment', 7),
('Shave & Trim', 20, 320.00, 'Classic shave and trim', 7),
('Volume Boost', 35, 650.00, 'Volume-boosting treatment', 7);

-- Perfect Look
INSERT INTO treatment (name, duration_minutes, price, description, tenant_id) VALUES
('Luxury Cut', 50, 900.00, 'Luxury salon experience', 8),
('Global Color', 90, 2800.00, 'Global hair coloring', 8),
('Hair Rejuvenation', 60, 1100.00, 'Hair rejuvenation therapy', 8),
('Beard Luxury', 30, 400.00, 'Luxury beard grooming', 8),
('Styling Pro', 40, 600.00, 'Professional event styling', 8),
('Glow Treatment', 45, 950.00, 'Hair glow enhancement', 8);

-- Insert Sample Customers (ROLE_CUSTOMER)
INSERT INTO user (email, name, password, contact, role) VALUES
('customer1@gmail.com', 'John Doe', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543300', 'ROLE_CUSTOMER'),
('customer2@gmail.com', 'Jane Smith', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543301', 'ROLE_CUSTOMER'),
('customer3@gmail.com', 'Mike Johnson', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543302', 'ROLE_CUSTOMER'),
('customer4@gmail.com', 'Sarah Williams', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543303', 'ROLE_CUSTOMER'),
('customer5@gmail.com', 'David Brown', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543304', 'ROLE_CUSTOMER');

-- Insert Sample Bookings
INSERT INTO booking (user_id, treatment_id, stylist_id, tenant_id, status, start_time, end_time) VALUES
-- Customer 1 bookings
(25, 1, 1, 1, 'CONFIRMED', '2026-10-15 10:00:00', '2026-10-15 10:30:00'),
(25, 7, 3, 2, 'CONFIRMED', '2026-10-16 14:00:00', '2026-10-16 14:35:00'),
(25, 13, 5, 3, 'PENDING', '2026-10-20 11:00:00', '2026-10-20 11:40:00'),
-- Customer 2 bookings
(26, 2, 2, 1, 'CONFIRMED', '2026-10-17 09:00:00', '2026-10-17 10:30:00'),
(26, 8, 4, 2, 'CANCELLED', '2026-10-18 15:00:00', '2026-10-18 15:15:00'),
(26, 14, 6, 3, 'CONFIRMED', '2026-10-22 13:00:00', '2026-10-22 13:45:00'),
-- Customer 3 bookings
(27, 3, 1, 1, 'PENDING', '2026-10-19 10:00:00', '2026-10-19 12:00:00'),
(27, 9, 3, 2, 'CONFIRMED', '2026-10-21 11:00:00', '2026-10-21 12:00:00'),
(27, 15, 5, 3, 'CONFIRMED', '2026-10-25 14:00:00', '2026-10-25 14:50:00'),
-- Customer 4 bookings
(28, 4, 2, 1, 'CONFIRMED', '2026-10-23 09:30:00', '2026-10-23 10:15:00'),
(28, 10, 4, 2, 'PENDING', '2026-10-24 16:00:00', '2026-10-24 16:20:00'),
(28, 16, 6, 3, 'CONFIRMED', '2026-10-26 12:00:00', '2026-10-26 13:00:00'),
-- Customer 5 bookings
(29, 5, 1, 1, 'CONFIRMED', '2026-10-27 10:00:00', '2026-10-27 10:20:00'),
(29, 11, 3, 2, 'CONFIRMED', '2026-10-28 14:00:00', '2026-10-28 14:25:00'),
(29, 17, 5, 3, 'PENDING', '2026-10-29 11:00:00', '2026-10-29 11:35:00');
