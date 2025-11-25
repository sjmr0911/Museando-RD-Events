-- Insert sample museums
INSERT INTO museums (id, name, description, address, city, state, country, postal_code, phone, email, website) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Metropolitan Museum', 'World-renowned museum featuring art and artifacts from ancient civilizations to contemporary works', '1000 Fifth Avenue', 'New York', 'NY', 'United States', '10028', '+1-212-535-7710', 'info@metmuseum.org', 'https://www.metmuseum.org'),
('550e8400-e29b-41d4-a716-446655440002', 'Modern Art Museum', 'Premier destination for modern and contemporary art exhibitions and educational programs', '11 West 53rd Street', 'New York', 'NY', 'United States', '10019', '+1-212-708-9400', 'info@moma.org', 'https://www.moma.org'),
('550e8400-e29b-41d4-a716-446655440003', 'Natural History Museum', 'Explore the natural world through extensive collections of specimens and interactive exhibits', 'Central Park West & 79th St', 'New York', 'NY', 'United States', '10024', '+1-212-769-5100', 'info@amnh.org', 'https://www.amnh.org');

-- Insert sample admin users
INSERT INTO users (id, email, password_hash, first_name, last_name, phone, role, email_verified, is_active) VALUES
('550e8400-e29b-41d4-a716-446655440010', 'admin@museumevents.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'Admin', 'User', '+1-555-0001', 'super_admin', TRUE, TRUE),
('550e8400-e29b-41d4-a716-446655440011', 'curator@metmuseum.org', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'Sarah', 'Johnson', '+1-555-0002', 'admin', TRUE, TRUE),
('550e8400-e29b-41d4-a716-446655440012', 'events@moma.org', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'Michael', 'Chen', '+1-555-0003', 'admin', TRUE, TRUE),
('550e8400-e29b-41d4-a716-446655440013', 'programs@amnh.org', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'Emily', 'Rodriguez', '+1-555-0004', 'admin', TRUE, TRUE);

-- Insert sample regular users
INSERT INTO users (id, email, password_hash, first_name, last_name, phone, role, email_verified, is_active) VALUES
('550e8400-e29b-41d4-a716-446655440020', 'john.doe@email.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'John', 'Doe', '+1-555-1001', 'user', TRUE, TRUE),
('550e8400-e29b-41d4-a716-446655440021', 'jane.smith@email.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'Jane', 'Smith', '+1-555-1002', 'user', TRUE, TRUE),
('550e8400-e29b-41d4-a716-446655440022', 'robert.wilson@email.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'Robert', 'Wilson', '+1-555-1003', 'user', TRUE, TRUE);

-- Insert sample events
INSERT INTO events (id, name, description, event_date, event_time, location, museum_id, capacity, price, category, status, featured, created_by) VALUES
('550e8400-e29b-41d4-a716-446655440030', 'Ancient Civilizations Exhibition Opening', 'Discover the mysteries of ancient civilizations through rare artifacts and interactive displays. This exclusive opening event features guided tours by our expert curators and complimentary refreshments.', '2024-02-15', '18:00:00', 'Main Gallery', '550e8400-e29b-41d4-a716-446655440001', 150, 25.00, 'Exhibition', 'active', TRUE, '550e8400-e29b-41d4-a716-446655440011'),
('550e8400-e29b-41d4-a716-446655440031', 'Modern Art Workshop', 'Hands-on workshop exploring contemporary art techniques with professional artists. Participants will create their own artwork using various mediums and receive personalized instruction.', '2024-02-20', '14:00:00', 'Art Studio', '550e8400-e29b-41d4-a716-446655440002', 30, 35.00, 'Workshop', 'active', FALSE, '550e8400-e29b-41d4-a716-446655440012'),
('550e8400-e29b-41d4-a716-446655440032', 'Dinosaur Discovery Tour', 'Family-friendly guided tour through our paleontology collection. Learn about prehistoric life and see our famous T-Rex skeleton up close with interactive demonstrations.', '2024-02-18', '10:00:00', 'Paleontology Wing', '550e8400-e29b-41d4-a716-446655440003', 50, 20.00, 'Tour', 'active', TRUE, '550e8400-e29b-41d4-a716-446655440013'),
('550e8400-e29b-41d4-a716-446655440033', 'Renaissance Masters Lecture', 'Expert lecture on Renaissance art and its influence on modern culture. Featuring renowned art historian Dr. Patricia Williams discussing masterpieces from our collection.', '2024-02-22', '19:00:00', 'Auditorium', '550e8400-e29b-41d4-a716-446655440001', 200, 15.00, 'Lecture', 'active', FALSE, '550e8400-e29b-41d4-a716-446655440011'),
('550e8400-e29b-41d4-a716-446655440034', 'Photography Exhibition: Urban Landscapes', 'Contemporary photography showcasing urban environments from around the world. Features works by emerging and established photographers exploring city life and architecture.', '2024-02-25', '16:00:00', 'Photography Gallery', '550e8400-e29b-41d4-a716-446655440002', 80, 18.00, 'Exhibition', 'active', FALSE, '550e8400-e29b-41d4-a716-446655440012'),
('550e8400-e29b-41d4-a716-446655440035', 'Mineral and Gem Showcase', 'Explore rare minerals and precious gems from our geological collection. Special presentation on the formation of crystals and their cultural significance throughout history.', '2024-02-28', '11:00:00', 'Geology Hall', '550e8400-e29b-41d4-a716-446655440003', 60, 22.00, 'Exhibition', 'active', TRUE, '550e8400-e29b-41d4-a716-446655440013');

-- Insert sample bookings
INSERT INTO bookings (id, user_id, event_id, quantity, total_amount, booking_status, payment_status, booking_reference, special_requirements) VALUES
('550e8400-e29b-41d4-a716-446655440040', '550e8400-e29b-41d4-a716-446655440020', '550e8400-e29b-41d4-a716-446655440030', 2, 50.00, 'confirmed', 'completed', 'BK-2024-001', 'Wheelchair accessible seating required'),
('550e8400-e29b-41d4-a716-446655440041', '550e8400-e29b-41d4-a716-446655440021', '550e8400-e29b-41d4-a716-446655440031', 1, 35.00, 'confirmed', 'completed', 'BK-2024-002', NULL),
('550e8400-e29b-41d4-a716-446655440042', '550e8400-e29b-41d4-a716-446655440022', '550e8400-e29b-41d4-a716-446655440032', 3, 60.00, 'confirmed', 'completed', 'BK-2024-003', 'Family with children ages 8, 10, 12'),
('550e8400-e29b-41d4-a716-446655440043', '550e8400-e29b-41d4-a716-446655440020', '550e8400-e29b-41d4-a716-446655440033', 1, 15.00, 'pending', 'pending', 'BK-2024-004', NULL);

-- Insert virtual tour access for ticket holders
INSERT INTO virtual_tour_access (id, user_id, booking_id, access_count, last_accessed_at) VALUES
('550e8400-e29b-41d4-a716-446655440050', '550e8400-e29b-41d4-a716-446655440020', '550e8400-e29b-41d4-a716-446655440040', 3, '2024-01-15 14:30:00'),
('550e8400-e29b-41d4-a716-446655440051', '550e8400-e29b-41d4-a716-446655440021', '550e8400-e29b-41d4-a716-446655440041', 1, '2024-01-16 09:15:00'),
('550e8400-e29b-41d4-a716-446655440052', '550e8400-e29b-41d4-a716-446655440022', '550e8400-e29b-41d4-a716-446655440042', 2, '2024-01-17 16:45:00');

-- Insert admin permissions
INSERT INTO admin_permissions (id, user_id, museum_id, permission_type, granted_by) VALUES
('550e8400-e29b-41d4-a716-446655440060', '550e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440001', 'manage_events', '550e8400-e29b-41d4-a716-446655440010'),
('550e8400-e29b-41d4-a716-446655440061', '550e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440001', 'view_analytics', '550e8400-e29b-41d4-a716-446655440010'),
('550e8400-e29b-41d4-a716-446655440062', '550e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440002', 'manage_events', '550e8400-e29b-41d4-a716-446655440010'),
('550e8400-e29b-41d4-a716-446655440063', '550e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440002', 'view_analytics', '550e8400-e29b-41d4-a716-446655440010'),
('550e8400-e29b-41d4-a716-446655440064', '550e8400-e29b-41d4-a716-446655440013', '550e8400-e29b-41d4-a716-446655440003', 'manage_events', '550e8400-e29b-41d4-a716-446655440010'),
('550e8400-e29b-41d4-a716-446655440065', '550e8400-e29b-41d4-a716-446655440013', '550e8400-e29b-41d4-a716-446655440003', 'view_analytics', '550e8400-e29b-41d4-a716-446655440010');

-- Insert sample event reviews
INSERT INTO event_reviews (id, event_id, user_id, booking_id, rating, review_text) VALUES
('550e8400-e29b-41d4-a716-446655440070', '550e8400-e29b-41d4-a716-446655440030', '550e8400-e29b-41d4-a716-446655440020', '550e8400-e29b-41d4-a716-446655440040', 5, 'Absolutely fascinating exhibition! The artifacts were incredible and the guided tour was very informative. Highly recommend to anyone interested in ancient history.'),
('550e8400-e29b-41d4-a716-446655440071', '550e8400-e29b-41d4-a716-446655440031', '550e8400-e29b-41d4-a716-446655440021', '550e8400-e29b-41d4-a716-446655440041', 4, 'Great hands-on workshop! Learned new techniques and the instructor was very helpful. Would love to attend more workshops like this.'),
('550e8400-e29b-41d4-a716-446655440072', '550e8400-e29b-41d4-a716-446655440032', '550e8400-e29b-41d4-a716-446655440022', '550e8400-e29b-41d4-a716-446655440042', 5, 'Perfect family activity! The kids were engaged throughout the entire tour and learned so much about dinosaurs. The interactive demonstrations were a hit!');

-- Insert sample notifications
INSERT INTO notifications (id, user_id, type, title, message, is_read) VALUES
('550e8400-e29b-41d4-a716-446655440080', '550e8400-e29b-41d4-a716-446655440020', 'booking_confirmation', 'Booking Confirmed', 'Your booking for Ancient Civilizations Exhibition Opening has been confirmed. Reference: BK-2024-001', TRUE),
('550e8400-e29b-41d4-a716-446655440081', '550e8400-e29b-41d4-a716-446655440021', 'booking_confirmation', 'Booking Confirmed', 'Your booking for Modern Art Workshop has been confirmed. Reference: BK-2024-002', TRUE),
('550e8400-e29b-41d4-a716-446655440082', '550e8400-e29b-41d4-a716-446655440022', 'booking_confirmation', 'Booking Confirmed', 'Your booking for Dinosaur Discovery Tour has been confirmed. Reference: BK-2024-003', TRUE),
('550e8400-e29b-41d4-a716-446655440083', '550e8400-e29b-41d4-a716-446655440020', 'event_reminder', 'Event Reminder', 'Reminder: Ancient Civilizations Exhibition Opening is tomorrow at 6:00 PM. Don''t forget to bring your ticket!', FALSE);
