// Project screenshots: drop an image named after the project slug into
// src/assets/projects/ (e.g. delta-institute.png) and it shows up automatically.
const files = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function shotFor(slug) {
  const hit = Object.entries(files).find(
    ([path]) => path.split('/').pop().replace(/\.[^.]+$/, '') === slug
  );
  return hit ? hit[1] : null;
}
