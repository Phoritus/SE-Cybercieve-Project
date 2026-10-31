import axios from 'axios';
import { supabase } from '@/src/api/supabaseClient';

const api = axios.create({
  // https://cybersieve-api-hoop.fly.dev/api
  // http://127.0.0.1:8000/api
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://cybersieve-api-hoop.fly.dev/api',
  headers: {
    'Content-Type': 'application/json',
  },
});


// Interceptor will always run "before" the request is sent to the backend
api.interceptors.request.use(
  async (config) => {
    // Get the latest session
    const { data: { session } } = await supabase.auth.getSession();
    
    // If a token exists, attach it to the request header (Bearer Token)
    if (session?.access_token) {
      config.headers.Authorization = `Bearer ${session.access_token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
