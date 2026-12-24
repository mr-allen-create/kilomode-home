/** @type {import('./$types').PageServerLoad} */
export async function load() {
  // The fetch
     db.fetch();
  const userStats = {
    username: "Xkilo99",
    milestone: "The most Kilomode badges"
  };

  return {
    userStats
  };
}
