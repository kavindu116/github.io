// ─────────────────────────────────────────────
//  Edit this file to update the site content.
// ─────────────────────────────────────────────

export const profile = {
  name: 'Kavindu',
  surname: 'Lakshan',
  roles: [
    'Backend Engineer',
    'Spring Boot & Jakarta EE',
    'Concurrency & distributed systems',
    'Java 21 enthusiast',
  ],
  location: 'Sri Lanka',
  status: 'Open to Software Engineer internships',
  email: 'skavindulakshan675@gmail.com',
  github: 'https://github.com/kavindu116',
  linkedin: 'https://www.linkedin.com/in/kavindu-lakshan2003',
  cv: 'cv.pdf', // put your CV in /public/cv.pdf
  photo: 'profile.jpg', // put your photo in /public/profile.jpg
  about:
    "I'm a final-year Software Engineering undergraduate who likes the parts of a system most people never see. I build backends with Spring Boot and Jakarta EE, and I care about what happens when two requests hit the same row at the same millisecond: locking strategies, transactional outboxes, message brokers and the tests that prove it all works.",
}

export const stack = [
  'Java 21', 'Spring Boot', 'Jakarta EE', 'PostgreSQL', 'Redis', 'RabbitMQ',
  'Kafka', 'Docker', 'Testcontainers', 'GitHub Actions', 'MySQL', 'Hibernate',
  'Next.js', 'React', 'Android', 'GlassFish', 'JUnit', 'Flyway',
]

// shot: screenshot in /public/shots (frame: 'browser' or 'phone'); leave it out for no image
// links: replace the GitHub profile fallback with the real repo URL where you have one
export const projects = [
  {
    id: '01',
    title: 'Clinic Appointment API',
    kind: 'Production-grade REST API',
    blurb:
      'A clinic booking backend built to survive concurrency: no double bookings, reliable notifications, and a CI pipeline that tests against real infrastructure.',
    highlights: [
      'PostgreSQL advisory locks (pg_advisory_xact_lock) to serialise bookings per slot',
      'Partial unique index as a correctness backstop',
      'Transactional outbox + FOR UPDATE SKIP LOCKED for at-least-once delivery',
      'Slots derived at runtime from availability rules',
    ],
    stack: ['Spring Boot 3.4', 'Java 21', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Testcontainers', 'GitHub Actions'],
    links: [{ label: 'GitHub', href: 'https://github.com/kavindu116' }],
    shot: { src: 'shots/clinic-api.jpg', frame: 'browser', label: 'localhost:8080/swagger-ui' },
    accent: '#c8f53c',
  },
  {
    id: '02',
    title: 'StagePass',
    kind: 'Event ticket booking platform',
    blurb:
      'A full ticketing platform: browse events, pay through PayHere, and receive tickets by email via an event-driven pipeline.',
    highlights: [
      'Kafka-driven ticket issuing and email delivery',
      'PayHere payment flow end to end',
      'JWT + Google sign-in authentication',
      'Redis on the hot paths of the booking flow',
    ],
    stack: ['Next.js', 'Spring Boot', 'Kafka', 'Redis', 'PayHere'],
    links: [
      { label: 'Backend', href: 'https://github.com/kavindu116/StagePass-Backend' },
      { label: 'Web', href: 'https://github.com/kavindu116/stagepass-web' },
    ],
    shot: { src: 'shots/stagepass.jpg', frame: 'browser', label: 'stagepass · home' },
    accent: '#ffb547',
  },
  {
    id: '03',
    title: 'ZeroHunger',
    kind: 'Food donation platform · Android + API',
    blurb:
      'Connects food donors with volunteers. Donations are matched by distance and pickups are proven with AI-verified photos.',
    highlights: [
      'AI proof verification through OpenRouter with multi-model fallback',
      'Haversine distance queries to find nearby donations',
      'Scheduled expiry job and polymorphic notifications schema',
      'Native Android app: MVVM, Retrofit, Material 3, Firebase Storage',
    ],
    stack: ['Spring Boot', 'PostgreSQL', 'Flyway', 'Android (Java)', 'Firebase', 'LLM APIs'],
    links: [{ label: 'GitHub', href: 'https://github.com/kavindu116' }],
    shot: { src: 'shots/zerohunger.jpg', frame: 'phone', label: 'My Donations screen' },
    accent: '#7ee0c3',
  },
  {
    id: '04',
    title: 'GlobalTrade SCM',
    kind: 'Enterprise supply chain system',
    blurb:
      'A multi-module Jakarta EE application (EJB, WAR, EAR) on GlassFish that exercises the enterprise toolkit properly.',
    highlights: [
      'All six container-managed transaction types demonstrated',
      'EJB timer services, interceptors and a custom PBKDF2 IdentityStore',
      'JAX-RS endpoints with a typed exception hierarchy',
      'Postman suite (30 requests, 66 assertions) + JMeter test plan',
    ],
    stack: ['Jakarta EE 10', 'EJB', 'GlassFish 7', 'MySQL 8', 'JAX-RS'],
    links: [{ label: 'GitHub', href: 'https://github.com/kavindu116' }],
    accent: '#b9a6ff',
  },
]

export const education = [
  {
    when: 'Final year',
    title: 'BSc (Hons) Software Engineering',
    where: 'Birmingham City University · delivered via Java Institute (JIAT)',
  },
  {
    when: 'Completed',
    title: 'Level 5 Professional Diploma in Software Engineering',
    where: 'Skills & Education Group Awards (UK)',
  },
  {
    when: 'Completed',
    title: 'Level 4 Professional Diploma in Software Engineering',
    where: 'Skills & Education Group Awards (UK)',
  },
]
