// ENGLISH TEXTS: same keys as fr.ts (TypeScript flags any missing key).
import type fr from './fr';

const en: typeof fr = {
  htmlLang: 'en',
  meta: {
    title: 'PyNav – Marine navigation app: NMEA dashboard and pypilot remote',
    description: 'PyNav shows your NMEA boat instruments on iPhone, iPad and Android and controls your pypilot. Free app, Pro lifetime access for a one-time €8.99 purchase, with no subscription.',
  },
  nav: { usages: 'Use cases', features: 'Features', compat: 'Compatibility', pricing: 'Free and Pro', faq: 'FAQ', menu: 'Menu', main: 'Main navigation', skip: 'Skip to content', langLabel: 'Language' },
  buttons: { appStore: 'Download on the App Store', googlePlay: 'Get it on Google Play', googlePlaySoon: 'Coming soon on Google Play' },
  hero: {
    title: 'Your pypilot and boat instruments, in your pocket.',
    subtitle: 'Control pypilot for free. With Pro, view the wind, speed and depth supplied by your boat’s NMEA installation.',
    placeholder: 'Placeholder visual: app screenshot coming soon',
  },
  usages: {
    items: [
      { title: 'pypilot autopilot', text: 'Control pypilot from your phone or tablet: target heading, pilot modes and settings. pypilot control is included in the free version.' },
      { title: 'NMEA dashboard', text: 'View wind, speed, depth and engine data on a customizable dashboard. Available with PyNav Pro and a compatible NMEA setup, with or without pypilot.' },
    ],
  },
  features: {
    title: 'What PyNav displays and controls',
    items: [
      { title: 'Wind data', text: 'View the wind data from your installation.' },
      { title: 'Speed and navigation', text: 'Follow your speed and navigation data.' },
      { title: 'Engine and gauges', text: 'Engine instruments and gauges to keep an eye on the machinery.' },
      { title: 'Configurable alarms', text: 'Set alarms that fit your boat and the way you sail.' },
    ],
  },
  compat: {
    title: 'Compatibility and requirements',
    text: 'PyNav connects to your setup over the network, through a suitable NMEA gateway or pypilot. It is available to download for iPhone, iPad and Android.',
    protocols: ['NMEA 0183', 'NMEA 2000 Raw', 'pypilot TCP'],
    limits: 'Compatibility depends on your hardware and network. PyNav is not guaranteed to work with every NMEA device.',
  },
  pricing: {
    title: 'Choose what you need on board',
    free: {"title": "Free version", "text": "pypilot remote control", "items": ["Engage and disengage the pilot", "Compass, wind, GPS and navigation modes", "Heading display and target heading entry", "Rudder angle and IMU data", "PID gains and pilot profiles", "Compass and rudder calibration", "Tack settings and servo statistics", "Wi-Fi connection to pypilot"], "detail": "Requires pypilot. pypilot data only."},
    pro: {"title": "Pro version — €8.99 lifetime", "text": "All free features, plus NMEA instruments", "items": ["External NMEA instrument data", "Customizable dashboard", "Apparent and true wind with history", "GPS and waypoint navigation", "Depth and atmospheric pressure", "Engine instruments and tank gauges", "Custom charts", "Sound, vibration and banner alarms"], "detail": "Requires a compatible network NMEA gateway. Works with or without pypilot."},
    note: 'Activate Pro in the app after installation. Reference price: French App Store. Your store displays the applicable price.',
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      { q: 'Is PyNav free?', a: 'Yes, the app is free to download. Pro costs €8.99 as a one-time in-app purchase for lifetime access, with no subscription.' },
      { q: 'Do I need pypilot to use PyNav?', a: 'No. You can use PyNav as an NMEA dashboard without pypilot, or as a pypilot remote.' },
      { q: 'Do I need internet on board?', a: 'Connections to pypilot and your instruments use the boat’s local network. Internet is needed for tasks such as downloading the app and verifying a Pro purchase.' },
      { q: 'How do I upgrade to Pro?', a: 'Install PyNav from your store, then unlock Pro in the app. It is a one-time lifetime purchase with no subscription. Check your NMEA gateway requirements first.' },
      { q: 'Which devices does PyNav run on?', a: 'PyNav is available for iPhone, iPad and Android on the App Store and Google Play.' },
      { q: 'Does PyNav replace my navigation instruments?', a: 'No. PyNav does not replace mandatory navigation equipment. The skipper remains responsible for the safety of the boat and for keeping a proper lookout.' },
    ],
  },
  cta: { title: 'Take your boat data with you.', text: 'Install PyNav on your phone or tablet. Unlock Pro in the app if your setup is compatible.' },
  footer: { safety: 'PyNav does not replace mandatory navigation equipment. The skipper remains responsible for the safety of the boat and for keeping a proper lookout.', rights: 'All rights reserved.', support: 'Support' },
};
export default en;
