// Example using Node's built-in http or Express
export async function getXkilo99Profile(req, res) {
  const data = await db.fetch({ apiKey: process.env.KILOMODE_API_KEY });

  const profile = {
    username: data?.username ?? "Xkilo99",
    milestone: data?.milestone ?? "The most Kilomode badges",
    pfp: data?.pfp ?? "/images/xkilo99-pfp.svg",
    badges: data?.badges ?? [
      { id: "platinum", name: "Platinum", img: "/images/badges/platinum.svg" },
      { id: "golden", name: "Golden", img: "/images/badges/golden.svg" },
      { id: "1st-anniversary", name: "1st anniversary participant", img: "/images/badges/1st-anniversary.svg" },
      { id: "kilojam", name: "KiloJam participant", img: "/images/badges/kilojam.svg" }
    ]
  };

  res.json(profile);
}
