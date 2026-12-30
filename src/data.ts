export const github = 'https://github.com/AjayJasperJ';
export const resume = `${import.meta.env.BASE_URL}AjayJasperJ_Resume.pdf`;
// Production work leads the collection for recruiters; experiments follow.
export const categories = [
  { name: 'Freelance' },
  { name: 'Vibecoded' },
  { name: 'Internship' },
  { name: 'Other Projects' },
  { name: 'Packages' },
];
export const projects = [
  { name: 'Wondertail', category: 'Vibecoded', status: 'In development', description: 'An offline island adventure featuring exploration, combat, and persistent progression. A Flutter + Flame edition and an evolving Godot 3D edition.', tags: ['Flutter', 'Flame', 'Godot'], repo: 'wondertail', link: 'https://ajayjasperj.github.io/wondertail/', label: 'Play browser preview', visual: 'world', private: false },
  { name: 'Mimic Mixamo', category: 'Vibecoded', status: 'In development', description: 'A Linux motion-capture prototype that maps webcam landmarks to a 3D character. Upper-body tracking and calibration work; full-body tracking is experimental.', tags: ['Flutter', 'Python', 'Motion tracking'], repo: 'mimic_mixamo', link: `${github}/mimic_mixamo`, label: 'Explore development', visual: 'mimic', private: false },
  { name: 'Nercha', category: 'Freelance', status: 'In production', description: 'A mobile app for accessing worship-related content on Android and iOS. I independently developed the Flutter client for production.', tags: ['Flutter', 'Worship', 'Client work'], repo: 'nercha-worship-app', link: '', label: 'Discuss this project', visual: 'nercha', private: true },
  { name: 'NearEstate', category: 'Freelance', status: 'In production', description: 'A platform for real estate events and property showcases. I built Flutter interfaces and event-management workflows for the production app.', tags: ['Flutter', 'Real estate', 'Events'], repo: 'near_estate_app', link: '', label: 'Discuss this project', visual: 'estate', private: true },
  { name: 'Hellenic', category: 'Freelance', status: 'In production', description: 'A mobile attendance application for a shipping organization. I developed Flutter interfaces for managing daily attendance.', tags: ['Flutter', 'Shipping', 'Attendance'], repo: 'hellenic_shipping_services', link: '', label: 'Discuss this project', visual: 'hellenic', private: true },
  { name: 'NeoWallet', category: 'Internship', status: 'Internship client project', description: 'An internship client application that strengthened my practical Flutter development experience.', tags: ['Flutter', 'Client project', 'Internship'], repo: 'Neo_Wallet', link: '', label: 'Discuss this project', visual: 'wallet', private: true },
  { name: 'Blood Connect', category: 'Internship', status: 'Internship client project', description: 'An internship Flutter project that helped me learn to turn client requirements into mobile interfaces.', tags: ['Flutter', 'Client project', 'Internship'], repo: 'Blood_Connect', link: '', label: 'Discuss this project', visual: 'blood', private: true },
  { name: 'iPhone Designer', category: 'Other Projects', status: 'APK available', description: 'A Flutter iPhone designer app created for an interview task. The v1.0 Android APK and source code are publicly available.', tags: ['Flutter', 'Android', 'UI design'], repo: 'Iphone_designer_App', link: `${github}/Iphone_designer_App/releases/download/v1.0/app-release.apk`, label: 'Download APK', visual: 'designer', private: false },
  { name: 'LIKE', category: 'Packages', status: 'Published package', description: 'Offline-first networking for Flutter, built on Dio and Hive. Multi-tier caching, intelligent retries, connectivity-aware requests, and reactive UI bindings.', tags: ['Flutter', 'Dio', 'Hive'], repo: 'like', link: 'https://pub.dev/packages/like', label: 'Explore on pub.dev', visual: 'like', private: false },
  { name: 'LIKE DevTool', category: 'Packages', status: 'Developer tool', description: 'A companion tool in the LIKE ecosystem, exploring reusable developer tooling for Flutter applications.', tags: ['Flutter', 'Developer tools', 'LIKE ecosystem'], repo: 'like_devtool', link: '', label: 'Discuss this tool', visual: 'devtool', private: true },
  { name: 'Flutter Calendars', category: 'Packages', status: 'Archived repository', description: 'A customizable Flutter calendar with flexible themes, date selection, and event markers for cross-platform scheduling interfaces.', tags: ['Flutter', 'Dart', 'Calendar UI'], repo: 'flutter_calenders', link: `${github}/flutter_calenders`, label: 'Explore repository', visual: 'calendar', private: false },
];
export const projectDownloads: Record<string, { label: string; href: string }[]> = {
  'Nercha': [
    { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.nercha.app&hl=en_IN' },
    { label: 'App Store', href: 'https://apps.apple.com/in/app/nercha/id6757637572' },
  ],
  'NearEstate': [
    { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.nearestate.events&hl=en_IN' },
    { label: 'App Store', href: 'https://apps.apple.com/in/app/near-estate/id6760655554' },
  ],
  'Hellenic': [
    { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.yashellenic.app&hl=en_IN' },
    { label: 'App Store', href: 'https://apps.apple.com/in/app/hellenics/id6760386957' },
  ],
  'Wondertail': [{ label: 'Download releases', href: `${github}/wondertail/releases` }],
  'Mimic Mixamo': [{ label: 'Download releases', href: `${github}/mimic_mixamo/releases` }],
};

export const email = 'ajayjasperj@outlook.com';
export const linkedin = 'https://www.linkedin.com/in/ajay-jasper-j-8563852b4/';
export type Project = typeof projects[number];
