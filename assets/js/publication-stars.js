// Keep the published count visible until a valid GitHub count is available.
document.querySelectorAll('.publication-stars').forEach(async (link) => {
  const count = link.querySelector('.star-count');
  const key = 'stars:' + link.pathname;
  const valid = (value) => Number.isSafeInteger(value) && value >= 0;

  try {
    const cached = JSON.parse(localStorage.getItem(key));
    if (cached && valid(cached.stars)) {
      count.textContent = cached.stars;
      if (Date.now() - cached.time < 15 * 60 * 1000) return;
    }
  } catch {
    // Private browsing may disable storage.
  }

  try {
    const response = await fetch('https://api.github.com/repos' + link.pathname);
    if (!response.ok) return;
    const { stargazers_count: stars } = await response.json();
    if (!valid(stars)) return;
    count.textContent = stars;
    localStorage.setItem(key, JSON.stringify({ stars, time: Date.now() }));
  } catch {
    // Offline visitors keep the cached or published count.
  }
});
