import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
let client;

export function getSupabaseClient() {
  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Configure VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY antes de usar o site.');
  }

  if (!client) {
    client = createClient(supabaseUrl, supabaseKey, {
      auth: {
        autoRefreshToken: true,
        detectSessionInUrl: true,
        persistSession: true,
      },
    });
  }

  return client;
}

export async function invokeFunction(name, options) {
  const { data, error } = await getSupabaseClient().functions.invoke(name, options);
  if (!error) return data;

  let message = error.message || 'Falha ao comunicar com o servidor.';
  if (error.context instanceof Response) {
    const response = error.context;
    try {
      const body = await response.clone().json();
      if (typeof body.message === 'string') message = body.message;
    } catch {
      message = `Falha ao comunicar com o servidor (HTTP ${response.status}).`;
    }

    const failure = new Error(message);
    failure.status = response.status;
    throw failure;
  }

  throw new Error(message);
}
