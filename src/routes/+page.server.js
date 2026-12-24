import { KILOMODE_API_KEY } from '$env/static/private';
import { error } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ fetch }) {
  // Replace with your actual API endpoint
  const response = await fetch('https://mr-allen-create.github.io/kilomode-hom ', {
    headers: {
      'Authorization': `Bearer ${oauth_ByUDnjly3EjqBOYiaoPyOUNiLZskEjZmL}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    throw error(response.status, 'Failed to fetch Kilomode user stats');
  }

  const userStats = await response.json();

  return {
    // Assumes your API returns { username: "...", milestone: "..." }
    userStats
  };
}
