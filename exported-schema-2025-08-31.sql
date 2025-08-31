-- =====================================================
-- EXPORTED SCHEMA FROM SUPABASE DATABASE
-- Generated on: 2025-08-31T13:44:23.181Z
-- =====================================================

-- Table: whatsapp_numbers
CREATE TABLE IF NOT EXISTS whatsapp_numbers (
  id TEXT,
  phone_number TEXT,
  name TEXT,
  is_primary BOOLEAN,
  is_active BOOLEAN,
  created_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE
);

-- Table: pages
CREATE TABLE IF NOT EXISTS pages (
  id TEXT,
  page_id TEXT,
  title TEXT,
  description TEXT,
  is_active BOOLEAN,
  created_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE
);

-- Table: page_content
CREATE TABLE IF NOT EXISTS page_content (
  id TEXT,
  page_id TEXT,
  section_id TEXT,
  content TEXT,
  type TEXT,
  created_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE
);

-- Table: shipments
CREATE TABLE IF NOT EXISTS shipments (
  id TEXT,
  tracking_number TEXT,
  customer_name TEXT,
  origin TEXT,
  destination TEXT,
  status TEXT,
  weight INTEGER,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE
);

-- Table: tracking_events
CREATE TABLE IF NOT EXISTS tracking_events (
  id TEXT,
  tracking_number TEXT,
  status TEXT,
  location TEXT,
  description TEXT,
  timestamp TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE
);

-- Table: faqs
CREATE TABLE IF NOT EXISTS faqs (
  id TEXT,
  question TEXT,
  answer TEXT,
  category TEXT,
  is_active BOOLEAN,
  created_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE
);

-- Table: settings
CREATE TABLE IF NOT EXISTS settings (
  id TEXT,
  key TEXT,
  value TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE
);

-- Table: users
CREATE TABLE IF NOT EXISTS users (
  id TEXT,
  email TEXT,
  name TEXT,
  password_hash TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE
);

-- Table: dashboard_stats
CREATE TABLE IF NOT EXISTS dashboard_stats (
  id TEXT,
  total_shipments INTEGER,
  active_tracking INTEGER,
  contact_messages INTEGER,
  revenue INTEGER,
  last_updated TIMESTAMP WITH TIME ZONE
);

