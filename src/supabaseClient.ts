import { createClient } from '@supabase/supabase-js';

// Safe lookup of environment variables across Server and Browser/Vite contexts
const getEnvVar = (key: string): string => {
  if (typeof process !== 'undefined' && process.env && process.env[key]) {
    return process.env[key] as string;
  }
  // Try Vite's import.meta.env if available
  const metaEnv = (import.meta as any).env;
  if (metaEnv && metaEnv[key]) {
    return metaEnv[key] as string;
  }
  if (metaEnv && metaEnv[`VITE_${key}`]) {
    return metaEnv[`VITE_${key}`] as string;
  }
  
  // Direct matching fallback values from the project sandbox setting in .env.example
  if (key === 'NEXT_PUBLIC_SUPABASE_URL') {
    return 'https://febhhhuzbzybjfzvasfd.supabase.co';
  }
  if (key === 'NEXT_PUBLIC_SUPABASE_ANON_KEY') {
    return 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZlYmhoaHV6Ynp5YmpmenZhc2ZkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAzNzU3MDQsImV4cCI6MjA5NTk1MTcwNH0.rb9MsH-Yw7Q5JdfOjvDASgTQl1h7wlfi08EK9RBaAd0';
  }
  
  return '';
};

const supabaseUrl = getEnvVar('NEXT_PUBLIC_SUPABASE_URL');
const supabaseAnonKey = getEnvVar('NEXT_PUBLIC_SUPABASE_ANON_KEY');

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
