/**
 * Default English translations — bundled into the JS so text renders
 * immediately on first paint without a network round-trip.
 */

const EN: Record<string, string> = {
  'nav.brand': 'Twitch Soundcheck',
  'nav.skip': 'Skip to content',
  'nav.home': 'Home',
  'nav.about': 'About',

  'home.hero.title': 'Twitch Extension Playground',
  'home.hero.caption':
    'Upload your extension .zip and see it rendered in Panel, Overlay, Mobile, and Config views.',
  'home.hero.cta': 'Get Started',

  'about.title': 'About',
  'about.content.p1':
    'Twitch Soundcheck is a fully client-side mock environment for Twitch Extension developers.',
}

export default EN
