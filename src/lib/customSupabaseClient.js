import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ygsxbsiigqudislodlow.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlnc3hic2lpZ3F1ZGlzbG9kbG93Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk1Mzc5NDUsImV4cCI6MjA3NTExMzk0NX0.4SOa3-YYTUERO3gewdc3Wa9ePW07QVtlgaXu--XQb6Y';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);