export const prerender = false;
import { getWebsites } from '../../lib/randomizer';

export async function GET() {
  try {
    const websites = await getWebsites();
    return new Response(JSON.stringify(websites), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch websites" }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
