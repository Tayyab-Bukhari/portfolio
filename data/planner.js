/** Questions in the planner. `multiple: true` lets the visitor pick more than one. */
export const planners = {
  dev: {
    title: 'Plan your app in a minute',
    intro: 'Answer four quick questions and get a ready-made brief you can send to me.',
    steps: [
      { key: 'App type', question: 'What are you building?', options: [['bag', 'Online store'], ['truck', 'Delivery'], ['chat', 'Social or chat'], ['briefcase', 'Business tool'], ['heart', 'Health'], ['sparkles', 'Something else']] },
      { key: 'Platforms', question: 'Where should it run?', multiple: true, options: [['android', 'Android'], ['apple', 'IOS'], ['help', 'Not sure yet']] },
      { key: 'Features', question: 'Which features do you need?', multiple: true, options: [['user', 'User accounts'], ['bell', 'Notifications'], ['chat', 'In-app chat'], ['pin', 'Maps and location'], ['bag', 'Payments'], ['layers', 'Offline use']] },
      { key: 'Start', question: 'When would you like to start?', options: [['rocket', 'As soon as possible'], ['calendar', 'Within a month'], ['timer', 'In a few months'], ['search', 'Just exploring']] },
    ],
  },
  social: {
    title: 'Build your growth plan',
    intro: 'Answer four quick questions and get a ready-made brief you can send to me.',
    steps: [
      { key: 'Business', question: 'What kind of business do you run?', options: [['scissors', 'Parlor or salon'], ['stethoscope', 'Doctor or clinic'], ['scale', 'Law firm'], ['utensils', 'Restaurant'], ['bag', 'Online store'], ['sparkles', 'Something else']] },
      { key: 'Main goal', question: 'What matters most right now?', options: [['calendar', 'More bookings'], ['call', 'More calls'], ['bag', 'More orders'], ['users', 'More followers']] },
      { key: 'Platforms', question: 'Where do you want help?', multiple: true, options: [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['youtube', 'YouTube'], ['x', 'X'], ['ubereats', 'Uber Eats'], ['help', 'Not sure yet']] },
      { key: 'Start', question: 'When would you like to start?', options: [['rocket', 'As soon as possible'], ['calendar', 'Within a month'], ['timer', 'In a few months'], ['search', 'Just exploring']] },
    ],
  },
};
