-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Storage for file uploads
INSERT INTO storage.buckets (id, name, public) VALUES ('uploads', 'uploads', true) ON CONFLICT (id) DO NOTHING;

-- Policy to allow public to view uploads
CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING ( bucket_id = 'uploads' );

-- Policy to allow authenticated users to upload
CREATE POLICY "Auth Upload" ON storage.objects FOR INSERT WITH CHECK ( bucket_id = 'uploads' AND auth.role() = 'authenticated' );

-- Policy to allow authenticated users to update
CREATE POLICY "Auth Update" ON storage.objects FOR UPDATE USING ( bucket_id = 'uploads' AND auth.role() = 'authenticated' );

-- Policy to allow authenticated users to delete
CREATE POLICY "Auth Delete" ON storage.objects FOR DELETE USING ( bucket_id = 'uploads' AND auth.role() = 'authenticated' );

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    service TEXT,
    description TEXT,
    status TEXT DEFAULT 'New',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Safely add description column if it doesn't exist
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'leads' AND column_name = 'description') THEN 
        ALTER TABLE leads ADD COLUMN description TEXT; 
    END IF; 
END $$;

-- Reload Supabase schema cache
NOTIFY pgrst, 'reload schema';

-- Enable real-time for leads
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' 
    AND schemaname = 'public' 
    AND tablename = 'leads'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE leads;
  END IF;
END $$;

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT DEFAULT 'info', -- 'info', 'success', 'warning', 'error'
    read BOOLEAN DEFAULT false,
    link TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Enable real-time for notifications
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' 
    AND schemaname = 'public' 
    AND tablename = 'notifications'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE notifications;
  END IF;
END $$;

-- Function to handle new lead notifications
CREATE OR REPLACE FUNCTION handle_new_lead()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO notifications (title, message, type, link)
  VALUES (
    'New Lead Received',
    'New lead received from ' || NEW.name || ' for ' || COALESCE(NEW.service, 'General Inquiry'),
    'success',
    '/admin/leads'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for new lead
DROP TRIGGER IF EXISTS on_new_lead ON leads;
CREATE TRIGGER on_new_lead
AFTER INSERT ON leads
FOR EACH ROW
EXECUTE FUNCTION handle_new_lead();

-- Create services table
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    category TEXT,
    price DECIMAL(10, 2),
    description TEXT,
    status TEXT DEFAULT 'Active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Create applications table
CREATE TABLE IF NOT EXISTS applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID REFERENCES leads(id),
    service_id UUID REFERENCES services(id),
    status TEXT DEFAULT 'Pending',
    total_price DECIMAL(10, 2),
    documents JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Create blogs table
CREATE TABLE IF NOT EXISTS blogs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    excerpt TEXT,
    content TEXT,
    image TEXT,
    author TEXT,
    category TEXT,
    trending BOOLEAN DEFAULT false,
    "readTime" TEXT,
    date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Safely add date column to blogs if it doesn't exist
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'blogs' AND column_name = 'date') THEN 
        ALTER TABLE blogs ADD COLUMN date DATE DEFAULT CURRENT_DATE; 
    END IF; 
END $$;

-- Safely add readTime column to blogs if it doesn't exist
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'blogs' AND column_name = 'readTime') THEN 
        ALTER TABLE blogs ADD COLUMN "readTime" TEXT; 
    END IF; 
END $$;

-- Reload Supabase schema cache
NOTIFY pgrst, 'reload schema';

-- Enable real-time for blogs
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' 
    AND schemaname = 'public' 
    AND tablename = 'blogs'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE blogs;
  END IF;
END $$;

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    content TEXT,
    rating INTEGER DEFAULT 5,
    role TEXT,
    business TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Safely add business column to testimonials if it doesn't exist
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'testimonials' AND column_name = 'business') THEN 
        ALTER TABLE testimonials ADD COLUMN business TEXT; 
    END IF; 
END $$;

-- Reload Supabase schema cache
NOTIFY pgrst, 'reload schema';

-- Enable real-time for testimonials
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' 
    AND schemaname = 'public' 
    AND tablename = 'testimonials'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE testimonials;
  END IF;
END $$;

-- Add some seed data
INSERT INTO services (name, category, price, description) VALUES
('GST Registration', 'GST', 1999.00, 'Complete GST registration service'),
('Company Incorporation', 'Startup', 15000.00, 'Pvt Ltd company registration'),
('Trademark', 'IPR', 4500.00, 'Trademark registration service');



-- Safely add image column to testimonials if it doesn't exist
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'testimonials' AND column_name = 'image') THEN 
        ALTER TABLE testimonials ADD COLUMN image TEXT; 
    END IF; 
END $$;

-- Safely add image column to services if it doesn't exist
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'services' AND column_name = 'image') THEN 
        ALTER TABLE services ADD COLUMN image TEXT; 
    END IF; 
END $$;

-- Reload Supabase schema cache
NOTIFY pgrst, 'reload schema';
