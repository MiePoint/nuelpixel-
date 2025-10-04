-- Insert demo properties (these will be visible to all users since they're available)
-- Note: We'll create a demo user first, then assign properties to them

-- Create demo user profile (this will be created after user signs up)
-- The actual auth user creation happens through Supabase Auth

-- Insert demo properties with a placeholder user_id that will be updated
INSERT INTO public.properties (
  id,
  user_id,
  title,
  description,
  price,
  property_type,
  location,
  latitude,
  longitude,
  bedrooms,
  bathrooms,
  area_sqft,
  images,
  phone_number,
  is_available
) VALUES 
(
  '550e8400-e29b-41d4-a716-446655440001',
  '00000000-0000-0000-0000-000000000000', -- Placeholder, will be updated
  'Kings Hotel and Bar',
  'Luxury hotel with modern amenities and excellent service',
  17000,
  'Hotel',
  'Onipanu, Lagos',
  6.5244,
  3.3792,
  0,
  0,
  5000,
  ARRAY['/images/house-exterior-1.jpg'],
  '+234-801-234-5678',
  true
),
(
  '550e8400-e29b-41d4-a716-446655440002',
  '00000000-0000-0000-0000-000000000000', -- Placeholder, will be updated
  'Posh Apartments Victoria Island',
  'Modern apartment in the heart of Victoria Island',
  26058,
  'Apartment',
  'Victoria Island, Lagos',
  6.4281,
  3.4219,
  2,
  2,
  1200,
  ARRAY['/images/house-exterior-2.jpg'],
  '+234-802-345-6789',
  true
),
(
  '550e8400-e29b-41d4-a716-446655440003',
  '00000000-0000-0000-0000-000000000000', -- Placeholder, will be updated
  'Ikeja Central Complex',
  'Spacious apartment complex with great facilities',
  100000,
  'Apartment',
  'Ikeja, Lagos',
  6.6018,
  3.3515,
  3,
  2,
  1500,
  ARRAY['/images/living-room-1.jpg'],
  '+234-803-456-7890',
  false
),
(
  '550e8400-e29b-41d4-a716-446655440004',
  '00000000-0000-0000-0000-000000000000', -- Placeholder, will be updated
  'Lekki Phase 1 Duplex',
  'Beautiful duplex in prime Lekki location',
  2500000,
  'House',
  'Lekki, Lagos',
  6.4698,
  3.4743,
  4,
  3,
  2500,
  ARRAY['/images/bedroom-1.jpg'],
  '+234-804-567-8901',
  true
);
