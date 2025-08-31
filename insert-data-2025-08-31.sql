-- =====================================================
-- DATA INSERT STATEMENTS
-- Generated on: 2025-08-31T13:44:40.301Z
-- =====================================================

-- Insert data into whatsapp_numbers
INSERT INTO whatsapp_numbers (id, phone_number, name, is_primary, is_active, created_at, updated_at) VALUES ('998dde56-0926-4980-a588-d09da59b5483', '(5756136440', 'Main', true, true, '2025-08-23T15:59:10.405499+00:00', '2025-08-23T15:59:10.405499+00:00');

-- Insert data into pages
INSERT INTO pages (id, page_id, title, description, is_active, created_at, updated_at) VALUES ('64f97544-2b65-49cc-bb32-84d8a59ff952', 'home', 'Home', 'Main landing page', true, '2025-08-23T15:38:44.190166+00:00', '2025-08-23T15:38:44.190166+00:00');
INSERT INTO pages (id, page_id, title, description, is_active, created_at, updated_at) VALUES ('fa31dceb-21a0-4a8a-9630-886a152bcffd', 'about', 'About Us', 'About Secure Lanes', true, '2025-08-23T15:38:44.190166+00:00', '2025-08-23T15:38:44.190166+00:00');
INSERT INTO pages (id, page_id, title, description, is_active, created_at, updated_at) VALUES ('ce2266f8-a15b-48c0-8cfc-0a4e78aedbf5', 'contact', 'Contact Us', 'Contact information and form', true, '2025-08-23T15:38:44.190166+00:00', '2025-08-23T15:38:44.190166+00:00');
INSERT INTO pages (id, page_id, title, description, is_active, created_at, updated_at) VALUES ('09b0300c-d511-4f0c-942a-0336b2c39f97', 'track', 'Track Shipment', 'Shipment tracking page', true, '2025-08-23T15:38:44.190166+00:00', '2025-08-23T15:38:44.190166+00:00');

-- Insert data into page_content
INSERT INTO page_content (id, page_id, section_id, content, type, created_at, updated_at) VALUES ('42dddf0a-191d-4d0c-9016-583fda6e9227', 'home', 'services', 'International Shipping, Express Delivery, Warehousing, Customs Clearance', 'text', '2025-08-23T15:38:44.190166+00:00', '2025-08-23T15:38:44.190166+00:00');
INSERT INTO page_content (id, page_id, section_id, content, type, created_at, updated_at) VALUES ('4df931ab-9237-45db-924e-37d6bd4c653e', 'about', 'mission', 'Our mission is to provide reliable and secure shipping solutions worldwide.', 'text', '2025-08-23T15:38:44.190166+00:00', '2025-08-23T15:38:44.190166+00:00');
INSERT INTO page_content (id, page_id, section_id, content, type, created_at, updated_at) VALUES ('af3f33e4-e66d-4256-a41e-c1a7ede52bf8', 'contact', 'info', 'Get in touch with our team for all your shipping needs.', 'text', '2025-08-23T15:38:44.190166+00:00', '2025-08-23T15:38:44.190166+00:00');
INSERT INTO page_content (id, page_id, section_id, content, type, created_at, updated_at) VALUES ('d358722b-c88f-4f35-bcad-7816b275e4a0', 'home', 'hero', 'TEST UPDATE: Welcome to Secure Lanes - Professional Shipping and Logistics Services', 'text', '2025-08-23T15:38:44.190166+00:00', '2025-08-23T16:15:51.309+00:00');

-- Insert data into shipments
INSERT INTO shipments (id, tracking_number, customer_name, origin, destination, status, weight, description, created_at, updated_at) VALUES ('3fcc3566-ffe9-460f-902b-067372e1072a', 'SL-2025-800897', 'Daniel ', 'USA', 'Canada ', 'pending', 60, 'Goods', '2025-08-24T09:59:07.353+00:00', '2025-08-24T09:59:08.572+00:00');
INSERT INTO shipments (id, tracking_number, customer_name, origin, destination, status, weight, description, created_at, updated_at) VALUES ('9b690bd0-c61c-422b-828a-6397c1dec079', 'SL-2025-485849', 'william gulli', 'Secure Lanes Facility, USA', 'Piazza Cavalieri di Vittorio Veneto, 4 - 20061 Carugate (MI) - Italy', 'pending', 20, 'Metal security vault containing some private information.', '2025-08-24T23:22:21.922+00:00', '2025-08-24T23:22:25.302+00:00');

-- Insert data into tracking_events
INSERT INTO tracking_events (id, tracking_number, status, location, description, timestamp, created_at) VALUES ('cccbcfc4-3f43-4235-979e-2b1eb0464d94', 'SL-2025-485849', 'pending', 'Secure Lanes Facility, USA', 'Shipment created', '2025-08-24T23:22:24.582+00:00', '2025-08-24T23:22:24.949367+00:00');
INSERT INTO tracking_events (id, tracking_number, status, location, description, timestamp, created_at) VALUES ('7b0ed085-3465-4696-974a-a8b3f7328ba6', 'SL-2025-485849', 'out_for_delivery', 'New York Seaport', 'Customs Facility', '2025-08-25T15:33:02.903+00:00', '2025-08-25T15:33:03.650692+00:00');

-- Insert data into faqs
INSERT INTO faqs (id, question, answer, category, is_active, created_at, updated_at) VALUES ('11ffa589-164e-4cdf-99ab-984e7af13950', 'How long does international shipping take?', 'International shipping typically takes 3-7 business days depending on the destination.', 'shipping', true, '2025-08-23T15:38:44.190166+00:00', '2025-08-23T15:38:44.190166+00:00');
INSERT INTO faqs (id, question, answer, category, is_active, created_at, updated_at) VALUES ('14f883b2-0903-4853-ae1b-5fb225675c3e', 'Do you provide tracking numbers?', 'Yes, all shipments come with real-time tracking numbers.', 'tracking', true, '2025-08-23T15:38:44.190166+00:00', '2025-08-23T15:38:44.190166+00:00');

-- Insert data into settings
INSERT INTO settings (id, key, value, description, created_at, updated_at) VALUES ('c398dfb7-220b-4464-89d6-0b06ece7151e', 'company_name', 'Secure Lanes', 'Company name', '2025-08-23T15:38:44.190166+00:00', '2025-08-23T15:38:44.190166+00:00');
INSERT INTO settings (id, key, value, description, created_at, updated_at) VALUES ('76a64346-4d89-4d04-b63d-4393e98eff76', 'contact_email', 'info@securelanes.com', 'Primary contact email', '2025-08-23T15:38:44.190166+00:00', '2025-08-23T15:38:44.190166+00:00');
INSERT INTO settings (id, key, value, description, created_at, updated_at) VALUES ('68c5f408-4697-4bc7-8ed8-55ffeb249ce1', 'contact_phone', '+1234567890', 'Primary contact phone', '2025-08-23T15:38:44.190166+00:00', '2025-08-23T15:38:44.190166+00:00');

-- Insert data into users
INSERT INTO users (id, email, name, password_hash, created_at, updated_at) VALUES ('872431fc-5f83-44ba-907c-203f0ba57665', 'admin@securelanes.com', 'Admin User', '$2b$10$xTQK5r2PeV6zO8MzomZpLuSD7GnL5Bze1NpnYLXVdQHX1E3TOKUoi', '2025-08-23T14:49:19.316794+00:00', '2025-08-23T14:49:19.316794+00:00');

-- Insert data into dashboard_stats
INSERT INTO dashboard_stats (id, total_shipments, active_tracking, contact_messages, revenue, last_updated) VALUES ('67d183f8-7746-4a6d-9e43-d19d1a0cda16', 1234, 567, 89, 45678, '2025-08-23T14:49:19.316794+00:00');
INSERT INTO dashboard_stats (id, total_shipments, active_tracking, contact_messages, revenue, last_updated) VALUES ('eeecae6e-88ef-4b3c-a781-3e0f7247033d', 1234, 567, 89, 45678, '2025-08-23T14:52:06.136931+00:00');

