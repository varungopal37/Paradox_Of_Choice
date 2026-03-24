export const prerender = false;
import { supabase } from '../../lib/supabase';

export async function POST({ request }) {
  try {
    const body = await request.json();
    const { url, title } = body;

    if (!url) {
      return new Response(JSON.stringify({ error: "URL is required" }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch (e) {
      return new Response(JSON.stringify({ error: "Invalid URL format" }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (supabase) {
      const { data, error } = await supabase
        .from('websites')
        .insert([
          { url, title, status: 'pending' },
        ]);

      if (error) {
        // If it's a duplicate URL, handle it gracefully
        if (error.code === '23505') {
          return new Response(JSON.stringify({ error: "This URL is already in our records." }), {
            status: 409,
            headers: { 'Content-Type': 'application/json' },
          });
        }
        throw error;
      }
    } else {
      // In development/fallback mode without Supabase
      console.log('Submission received (Mock Mode):', { url, title });
    }

    return new Response(JSON.stringify({ message: "Success" }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error("Submission Error:", error);
    return new Response(JSON.stringify({ error: "Failed to process submission." }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
