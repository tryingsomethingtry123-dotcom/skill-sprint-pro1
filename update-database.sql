-- Update existing tables and add missing ones

-- 1. Update users table to profiles table with subscription_tier
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    subscription_tier VARCHAR(50) DEFAULT 'free',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Update resumes table to include style field
ALTER TABLE resumes ADD COLUMN IF NOT EXISTS style VARCHAR(100) DEFAULT 'modern';

-- 3. Create skills table
CREATE TABLE IF NOT EXISTS skills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    skill_name VARCHAR(255) NOT NULL,
    score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_skills_user_id ON skills(user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);

-- 5. Migrate existing users data to profiles (if needed)
INSERT INTO profiles (id, name, email, created_at)
SELECT id, name, email, created_at FROM users
ON CONFLICT (email) DO NOTHING;

-- 6. Update resumes to reference profiles instead of users
ALTER TABLE resumes 
ADD COLUMN IF NOT EXISTS profile_user_id UUID REFERENCES profiles(id);

-- Update existing resumes to link to profiles
UPDATE resumes 
SET profile_user_id = profiles.id 
FROM profiles 
WHERE resumes.user_id = profiles.id;

-- 7. Add download_count to resumes
ALTER TABLE resumes ADD COLUMN IF NOT EXISTS download_count INTEGER DEFAULT 0;
