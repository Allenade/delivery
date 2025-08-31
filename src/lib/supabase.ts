import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://gcwelmrydumgdqqopmoi.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdjd2VsbXJ5ZHVtZ2RxcW9wbW9pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY2NDM5NzUsImV4cCI6MjA3MjIxOTk3NX0.dnrEa5QnU5lNtIBQxpdSXAtCvUAdO_Ze3xSP-p1vD2A";
const supabaseServiceKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdjd2VsbXJ5ZHVtZ2RxcW9wbW9pIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjY0Mzk3NSwiZXhwIjoyMDcyMjE5OTc1fQ.c_13j25ahpCv5Jg8Fka3L22rm4os9ZLRsW8GDGx73Sc";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

// Database types
export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface PageContent {
  id: string;
  page_id: string;
  section_id: string;
  content: string;
  type: "text" | "content" | "numbers" | "form";
  created_at: string;
  updated_at: string;
}

export interface AdminStats {
  id: string;
  total_shipments: number;
  active_tracking: number;
  contact_messages: number;
  revenue: number;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: "unread" | "read" | "replied";
  created_at: string;
}

export interface TrackingData {
  id: string;
  tracking_number: string;
  status: string;
  location: string;
  description: string;
  timestamp: string;
  created_at: string;
}
