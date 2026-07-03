// lib/supabase.js
import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// Removed the "/rest/v1/" from the end of the URL
const supabaseUrl = 'https://pfncwztwjspkymxnzsfe.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBmbmN3enR3anNwa3lteG56c2ZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMwNjM4MDMsImV4cCI6MjA5ODYzOTgwM30.6xylBbFJ8V9xhAq7JNKS8J5qABJ-8a9zPETIQRmZWZM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});