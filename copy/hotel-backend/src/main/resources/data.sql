INSERT INTO hotels (name, location, description, image_url, amenities) VALUES 
('Grand Ocean Resort', 'Maldives', 'A beautiful resort by the beach with crystal clear waters and luxurious suites. Experience the ultimate relaxation.', 'https://images.unsplash.com/photo-1542314831-c6a4d27ce66b?w=800', 'Pool, Free WiFi, Spa, Gym'),
('Mountain Peak Inn', 'Swiss Alps', 'Cozy rooms with breathtaking mountain views. Perfect for a ski getaway or a summer hike.', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800', 'Heated Pool, Skiing access, Free Breakfast'),
('Urban City Hotel', 'New York', 'Right in the heart of downtown, steps away from major attractions and shopping.', 'https://images.unsplash.com/photo-1551882547-ff40eb0d1b73?w=800', 'City View, Free WiFi, Business Center');

INSERT INTO rooms (name, capacity, price_per_night, is_available, hotel_id) VALUES 
('Ocean View Suite', 2, 250.0, true, 1),
('Beachfront Villa', 4, 500.0, true, 1),
('Alpine Standard', 2, 120.0, true, 2),
('Alpine Luxury Suite', 4, 300.0, true, 2),
('Downtown King', 2, 180.0, true, 3),
('Penthouse', 2, 600.0, true, 3);
