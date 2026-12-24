import { KILOMODE_API_KEY } from '$env/static/private';
// Import your db helper here, e.g.:
// import { db } from '$lib/server/db';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
  // Pass the API key into db.fetch() and await the result
  const data = await db.fetch({ apiKey: KILOMODE_API_KEY });

  const userStats = {
    username: data.username ?? "Xkilo99",
    milestone: data.milestone ?? "The most Kilomode badges"
  };

  return {
    userStats
  };
}
