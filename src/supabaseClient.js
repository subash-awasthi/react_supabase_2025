// Centralized Supabase client
import { createClient } from '@supabase/supabase-js';

// Vite exposes env vars via import.meta.env
const supabaseUrl = "https://pzwswllsvufsrvvepzzz.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB6d3N3bGxzdnVmc3J2dmVwenp6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExNzA4NDAsImV4cCI6MjA3Njc0Njg0MH0.ByzMQQ-sccmTQXz61Ug36RmTk4xhXrktAACY9lZQOvM";

// Create a single client for your app
export const supabase = createClient(supabaseUrl, supabaseKey);

// Helpers used by Admin auth (optional emailless “magic link” or OAuth could be added later)
// For this tutorial we’ll use anon reads + “temporary” login via supabase.auth.signInWithPassword.
// Create a test user in Supabase Auth for admin access.