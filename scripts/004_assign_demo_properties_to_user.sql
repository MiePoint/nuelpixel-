-- This script will be used to assign demo properties to a specific user
-- Run this after a demo user is created

-- Update demo properties to assign them to the first user that signs up
-- This is a one-time operation to populate the database with demo data

DO $$
DECLARE
    demo_user_id UUID;
BEGIN
    -- Get the first user ID from the auth.users table
    SELECT id INTO demo_user_id FROM auth.users LIMIT 1;
    
    -- Only proceed if we found a user
    IF demo_user_id IS NOT NULL THEN
        -- Update the placeholder properties with the actual user ID
        UPDATE public.properties 
        SET user_id = demo_user_id 
        WHERE user_id = '00000000-0000-0000-0000-000000000000';
        
        RAISE NOTICE 'Demo properties assigned to user: %', demo_user_id;
    ELSE
        RAISE NOTICE 'No users found. Demo properties remain unassigned.';
    END IF;
END $$;
