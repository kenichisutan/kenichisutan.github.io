export default defineAppConfig({
  site: {
    // Site alias; never put a real name here.
    name: 'kenipedia',
    // How the boxed logo spells it; the accent is decorative, the name above is canonical.
    logoText: 'kenipédia',
    description: 'Music, photos and writing.',
    // Kept in parts so the full address never sits in the static HTML for scrapers.
    contact: { user: 'contact', domain: 'kenipedia.fr' },
  },
});
