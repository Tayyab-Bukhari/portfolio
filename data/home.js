/** Content of the home (app development) page. Edit freely. */
export const home = {
  // Rotating titles in the hero.
  roles: [
    'Mobile App Developer',
    'React Native Developer',
    'Flutter Developer',
    'Android App Developer',
    'IOS App Developer',
    'API Integration Specialist',
  ],

  stats: [
    { label: 'Years in mobile apps', since: '2021-01', suffix: '+' },
    { label: 'Featured apps', value: 5 },
    { label: 'Companies', value: 7 },
  ],

  skills: [
    'React Native', 'Flutter', 'Dart', 'Android', 'IOS Development', 'Kotlin', 'Java', 'Android SDK',
    'Jetpack Compose', 'Firebase', 'API Integration', 'Offline Database', 'Google AdMob', 'Git', 'UI / UX',
    'Performance Optimization', 'Testing & Validation', 'App Deployment',
    'Problem Solving', 'Design Thinking', 'Graphic Design', 'Digital Marketing',
  ],

  services: [
    { icon: 'react', title: 'React Native App Development', text: 'One codebase for Android and IOS, from the first screen to store release.' },
    { icon: 'flutter', title: 'Flutter App Development', text: 'Cross-platform apps in Flutter and Dart with a consistent interface on Android and IOS.' },
    { icon: 'android', title: 'Android App Development', text: 'Native apps in Kotlin or Java, including delivery, dating, chat and e-commerce apps.' },
    { icon: 'apple', title: 'IOS App Development', text: 'Apps for iPhone, from interface design through testing and App Store release.' },
    { icon: 'firebase', title: 'Firebase & API Integration', text: 'Connect your app to Firebase and REST APIs with dependable data flow.' },
    { icon: 'sqlite', title: 'Offline Database', text: 'Local storage so your app keeps useful data on the device.' },
    { icon: 'admob', title: 'Google AdMob Integration', text: 'Add Google ads to your app so it can earn revenue.' },
    { icon: 'html5', title: 'Website to Mobile App', text: 'Turn your website into a customised mobile app with a splash screen and ads.' },
    { icon: 'wrench', title: 'Bug Fixing & Optimization', text: 'Find and fix bugs in your existing mobile app, then test and tune it.' },
  ],

  // `mockup` picks a drawn screen from components/home/Mockup.jsx; `shots` shows real screenshots instead.
  // `colors` tint the card.
  projects: [
    {
      title: 'Field Operations Platform',
      period: 'Latest project · React Native',
      text: 'An enterprise field operations platform for direct-to-consumer home services organizations, built entirely in React Native and available on Android and IOS by invitation.',
      tags: ['React Native', 'Android', 'IOS', 'Business'],
      highlights: ['Built entirely in React Native', 'For direct-to-consumer home services', 'Android and IOS, available by invitation'],
      badges: [{ icon: 'react', label: 'React Native' }, { icon: 'android', label: 'Android & IOS' }],
      shots: [
        { src: '/images/projects/field-map.jpg', alt: 'Map of jobs in the field operations app' },
        { src: '/images/projects/field-leads.jpg', alt: 'Recent leads in the field operations app' },
        { src: '/images/projects/field-jobs.jpg', alt: 'Job tracker in the field operations app' },
      ],
      colors: ['#34f5a6', '#0f766e'],
      links: [
        { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.revdsm' },
        { label: 'App Store', url: 'https://apps.apple.com/us/app/revdsm/id6775457391' },
      ],
    },
    {
      title: 'Social Networking App',
      period: 'Preesoft · Android (Kotlin)',
      text: 'A social app for car enthusiasts, built natively for Android in Kotlin. Members share rides, organise meet-ups and browse a marketplace of cars, parts and services. My work includes real-time notifications, in-app chat and a redesigned interface with Jetpack Compose.',
      tags: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Chat'],
      highlights: ['Real-time notifications', 'In-app chat', 'Interface redesigned with Jetpack Compose', 'Feed, meet-ups and a marketplace for car enthusiasts'],
      badges: [{ icon: 'chat', label: 'Live chat' }, { icon: 'bell', label: 'Notifications' }],
      shots: [
        { src: '/images/projects/social-tour.jpg', alt: 'The Tour feed of the social app' },
        { src: '/images/projects/social-shop.jpg', alt: 'The marketplace of the social app' },
        { src: '/images/projects/social-meetups.jpg', alt: 'The meet-ups list of the social app' },
      ],
      colors: ['#a78bfa', '#5b21b6'],
      links: [
        { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.rideart.prod' },
      ],
    },
    {
      title: 'Lifemaster — Reminder App',
      period: 'IOS app · Released April 2022',
      text: 'A life management and productivity app for students on IOS. Colour-coded modules bring homework, timetable, calendar, reminders, notes, habits and creative projects together in one place, with a Today page that shows what is done and what is left.',
      tags: ['IOS', 'Productivity', 'Reminders', 'Students'],
      highlights: ['Recurring, colour-coded reminders linked to tasks', 'Homework, timetable and calendar in one place', 'Habit tracking by week, month and year', 'Notes and long-term creative projects'],
      badges: [{ icon: 'bell', label: 'Reminders' }, { icon: 'calendar', label: 'Calendar' }],
      shots: [
        { src: '/images/projects/lifemaster-home.jpg', alt: 'Home screen of the reminder app with its colour-coded modules' },
        { src: '/images/projects/lifemaster-today.jpg', alt: 'The Today page listing tasks to do and tasks done' },
        { src: '/images/projects/lifemaster-habits.jpg', alt: 'The habits page showing weekly progress' },
      ],
      colors: ['#d946ef', '#86198f'],
      links: [
        { label: 'Website', icon: 'external', url: 'https://lifemasterapp.com/' },
        { label: 'App Store', icon: 'apple', url: 'https://apps.apple.com/us/app/lifemaster-app/id1609220788' },
      ],
    },
    {
      title: 'Salon Management App',
      period: 'Dec 2026 · Demo project · React Native',
      text: 'A salon app for Pakistan covering slot booking, a live queue, visit reminders, walk-ins, billing and staff commission, with four user roles and an admin portal. One React Native codebase serves Android, IOS and web. It runs on sample data and is not yet connected to a real server.',
      tags: ['React Native', 'Expo', 'TypeScript', 'Demo'],
      highlights: ['Slot booking, live queue and visit reminders', 'Reception billing with Cash, JazzCash and Easypaisa', 'Staff commission and owner earnings', 'Clean Architecture with Jest and Maestro tests'],
      badges: [{ icon: 'calendar', label: 'Slot booking' }, { icon: 'users', label: 'Four roles' }],
      shots: [
        { src: '/images/projects/salon-queue.png', alt: 'Live queue screen of the salon app' },
        { src: '/images/projects/salon-booking.png', alt: 'Slot booking screen of the salon app' },
        { src: '/images/projects/salon-billing.png', alt: 'Billing screen of the salon app' },
      ],
      colors: ['#5b8def', '#1e3a6e'],
      links: [
        { label: 'GitHub', icon: 'github', url: 'https://github.com/Tayyab-Bukhari/barbar-app' },
      ],
    },
    {
      title: 'Quiz Game App',
      period: 'Dec 2026 · Learning project · React Native',
      text: 'A fast, colourful trivia game where players answer against the clock, earn coins and unlock levels across eight categories. Built to practise Firebase, sign-in and AdMob. The screenshots use Google’s test ads.',
      tags: ['React Native', 'Expo', 'Firebase', 'AdMob', 'TypeScript'],
      highlights: ['Eight categories served from Firebase Firestore', 'Email and Google sign-in, with progress saved to your account', 'Coins, lifelines, daily rewards and a leaderboard', 'Three themes and every AdMob ad format'],
      badges: [{ icon: 'target', label: 'Timed levels' }, { icon: 'star', label: 'Coins and stars' }],
      shots: [
        { src: '/images/projects/quiz-play.png', alt: 'A question in the quiz game' },
        { src: '/images/projects/quiz-home.png', alt: 'Home screen of the quiz game' },
        { src: '/images/projects/quiz-night.png', alt: 'The quiz game in its night theme' },
      ],
      colors: ['#fb923c', '#9a3412'],
      links: [
        { label: 'GitHub', icon: 'github', url: 'https://github.com/Tayyab-Bukhari/QuizBazaar' },
      ],
    },
    {
      title: 'Frjar — Construction App',
      period: 'Mar – Dec 2024',
      text: 'An all-in-one construction platform that brings material purchases, consultant hiring, equipment rentals, maintenance services and real estate browsing into a single app.',
      tags: ['Android', 'Marketplace', 'Services', 'Real Estate'],
      highlights: ['Material purchases and equipment rentals', 'Consultant hiring and maintenance services', 'Real estate browsing'],
      badges: [{ icon: 'layers', label: 'Materials' }, { icon: 'home', label: 'Real estate' }],
      shots: [
        { src: '/images/projects/frjar-explore.jpg', alt: 'Home screen of the construction app with featured products' },
        { src: '/images/projects/frjar-products.jpg', alt: 'Building materials listing in the construction app' },
        { src: '/images/projects/frjar-welcome.jpg', alt: 'Welcome screen of the construction app' },
      ],
      colors: ['#fbbf24', '#9a3412'],
      links: [
        { label: 'APKPure', url: 'https://apkpure.com/frjar/com.frjar.customer' },
      ],
    },
    {
      title: 'Period Tracker & Ovulation',
      period: 'Jan – Apr 2024',
      text: 'A period, ovulation and fertility tracker that predicts upcoming periods and fertile windows, lets users log moods and symptoms, and gives personalised insights into their menstrual cycle, even when it is irregular.',
      tags: ['Android', 'Health', 'Personalisation', 'Predictions'],
      highlights: ['Period, ovulation and fertile-window predictions', 'Mood and symptom logging', 'Personalised insights, even for irregular cycles'],
      badges: [{ icon: 'chart', label: 'Insights' }, { icon: 'calendar', label: 'Cycle' }],
      shots: [
        { src: '/images/projects/cycle-overview.jpg', alt: 'Cycle overview screen of the period tracker' },
        { src: '/images/projects/cycle-symptoms.jpg', alt: 'Mood and symptom logging screen' },
        { src: '/images/projects/cycle-calendar.jpg', alt: 'Calendar showing logged and predicted periods' },
      ],
      colors: ['#fb7185', '#9d174d'],
      links: [
        { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.smnway.periodtracker' },
      ],
    },
    {
      title: 'Device Info: Check System, CPU',
      period: 'Nov – Dec 2023',
      text: 'A diagnostic app showing real-time details about the system, CPU, memory, battery and sensors of an Android device.',
      tags: ['Android', 'Diagnostics', 'Real-time data'],
      highlights: ['System and CPU details', 'Memory and battery status', 'Real-time sensor information'],
      badges: [{ icon: 'cpu', label: 'CPU' }, { icon: 'battery', label: 'Battery' }],
      shots: [
        { src: '/images/projects/device-apps.jpg', alt: 'Installed apps list in the device info app' },
        { src: '/images/projects/device-widgets.jpg', alt: 'Widget settings of the device info app' },
        { src: '/images/projects/device-monitor.jpg', alt: 'Live CPU, memory, battery and temperature widget on a home screen' },
      ],
      colors: ['#38d9ff', '#1e40af'],
      links: [
        { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.vijay.deviceinfo' },
      ],
    },
  ],

  experience: [
    { role: 'Mobile Application Developer', meta: 'Preesoft · Jan 2026 – Present' },
    { role: 'Android Application Developer', meta: 'Preesoft · Jul 2025 – Jan 2026' },
    { role: 'Freelance Android Developer', meta: 'Fiverr · Jan 2023 – Present', text: 'Custom Android apps in Java and Kotlin, from UI design to deployment, with Firebase, API, offline database and AdMob integration.' },
    { role: 'Android Engineer', meta: 'Coder Crew · Feb 2025 – May 2025' },
    { role: 'Android Developer', meta: 'nFinity Solutions · May 2024 – Dec 2024', text: 'Designing, developing and implementing features for the company’s Android applications.' },
    { role: 'Android Developer', meta: 'Champs Technologies · Mar 2023 – Feb 2024', text: 'Android product development focused on user experience.' },
    { role: 'Android Developer', meta: 'Kodex Technologies · Feb 2022 – Jan 2023', text: 'Developed and enhanced Android apps, designed UI/UX with cross-functional teams, built new features and resolved technical issues.' },
    { role: 'Android Developer', meta: 'DEVXON · Jul 2021 – Jan 2022', text: 'Gathered client requirements, planned project strategy, translated designs and developed app functionality.' },
    { role: 'Android Developer', meta: 'Capitol Technology Solutions · Jan 2021 – Mar 2021', text: 'Designed user interfaces, joined planning for future releases and improved layouts using the Android SDK.' },
  ],

  education: [
    { title: 'BS Computer Science', place: 'Government College University, Faisalabad', period: '2017 – 2021' },
    { title: 'Intermediate, Computer Science', place: 'Govt College Shahdara, Lahore', period: '2014 – 2017' },
    { title: 'Matriculation, Computer Science', place: 'Worker’s Welfare Boys School, Shahdara', period: '2014' },
    { title: 'Digital Marketing Course', place: 'DigiSkills', period: '2020' },
  ],

  gallery: [
    { src: '/images/preesoft-event.jpg', alt: 'Two people holding a Preesoft box on stage', caption: 'At a Preesoft event', width: 1200, height: 907 },
    { src: '/images/speaking.jpg', alt: 'Tayyab speaking at a podium', caption: 'Speaking at Four Points by Sheraton', width: 800, height: 1200 },
  ],

  process: [
    { title: 'Discover', text: 'We agree on your goals, users and must-have features.' },
    { title: 'Design', text: 'Screens and flows are planned before code is written.' },
    { title: 'Develop', text: 'I build in stages so you can try progress and give feedback.' },
    { title: 'Deliver', text: 'Testing, performance tuning and preparation for release.' },
  ],
};
