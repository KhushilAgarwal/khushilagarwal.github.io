/* All the text on the site that you may want to change lives in this file. */
window.SITE = {
  roles: ['Backend Engineer', 'Java Developer', 'Performance Tuner', 'Cloud Builder', 'Automation Fan'],

  rooms: [
    {
      id: 'performance', nav: 'Performance', plate: 'Query &<br>Performance',
      c1: '#24395c', c2: '#14213b', accent: '#7fa6e8',
      title: 'Query & Performance',
      tag: 'Seconds down to milliseconds',
      list: ['PostgreSQL query plans and indexes', 'PostGIS clustering at scale', 'Hibernate and JPA tuning', 'Memory-safe exports', 'Before and after, always measured'],
      intro: 'Reports that timed out, exports that ran out of memory, maps that took half a minute. Here is what was slow, and what fixed it.',
      projects: [
        { scene: 'cluster', label: 'Geospatial', name: 'Clustering 263k risks', sub: 'Insurance risk analytics',
          text: 'Grouping insured locations on a map took 34 seconds. Many points sat on the same spot, and a nested loop compared about 394 million pairs. I removed the duplicates before clustering and took the loop out.',
          stat: ['34 s', '0.6 s', 'about 59× faster, measured on staging'], chips: ['PostGIS', 'ST_ClusterDBSCAN', 'PostgreSQL'] },
        { scene: 'memory', label: 'Exports', name: 'The export that stopped crashing', sub: 'Large Excel reports',
          text: 'A large Excel export failed with an out-of-memory error at 150,000 rows. I rebuilt it to stream in small batches, then compared old and new files cell by cell to prove they match.',
          stat: ['Crash', '53 MB', '300,000 rows in 7 seconds'], chips: ['Java', 'Apache POI', 'Streaming'] },
        { scene: 'queries', label: 'Hibernate', name: '22,652 queries for one page', sub: 'Production bug',
          text: 'Opening one big schedule fired around 22,652 selects, ran for over two minutes and then ran out of memory. The cause was one eagerly loaded list. A projection that reads only the needed columns replaced it.',
          stat: ['22,652', 'Projection', 'selects behind a single load, gone'], chips: ['Hibernate', 'JPA', 'Spring Boot'] },
        { scene: 'latency', label: 'Reporting', name: 'Underwriting reports, twice as quick', sub: 'Multi-GB PostgreSQL data',
          text: 'Critical risk reports were scanning full tables. I reworked the query plans with targeted indexes, stored procedures and materialized views.',
          stat: ['p95', '~50%', 'lower query latency on key reports'], chips: ['PostgreSQL', 'Indexing', 'Materialized views'] }
      ]
    },
    {
      id: 'cloud', nav: 'Cloud', plate: 'Cloud &<br>Events',
      c1: '#533a48', c2: '#33232d', accent: '#d79ab8',
      title: 'Cloud & Events',
      tag: 'Systems that speak up when they fail',
      list: ['AWS Lambda and SQS', 'Alerts straight to Slack', 'Event-driven integrations', 'Live config without restarts', 'Platform upgrades'],
      intro: 'Services fail. What matters is how soon you know and how well they recover. This is the plumbing I built for that.',
      projects: [
        { scene: 'alerts', label: 'Alerting', name: 'Failures that find us first', sub: 'Failed-message monitoring',
          text: 'Failed messages used to sit in queues until somebody noticed. This pipeline collects them from 16 backend services and posts them to Slack, so the team hears about a problem within hours, not the next day.',
          stat: ['~1 day', '< 2 h', 'to detect an incident'], chips: ['AWS Lambda', 'SQS', 'Slack API'] },
        { scene: 'reload', label: 'Distributed systems', name: 'Config changes without a restart', sub: 'Hot reload across 5 microservices',
          text: 'One change fans out to five services on its own thread pool and lands in their in-memory caches. New values are fetched first and swapped in after, so a failed refresh never wipes the live config.',
          stat: ['5', 'services', 'updated live, with a safe fallback'], chips: ['Spring Boot', 'Concurrency', 'Caching'] },
        { scene: 'events', label: 'Integration', name: 'Claims events you can trust', sub: 'Insurance operations platform',
          text: 'An event-driven claims integration covering nine event types. Webhooks are signed, duplicates are ignored, failures retry with growing gaps, and rejected events can be replayed.',
          stat: ['9', 'event types', 'signed, deduplicated, replayable'], chips: ['Webhooks', 'Retries', 'REST APIs'] },
        { scene: 'upgrade', label: 'Modernization', name: 'Ten services, one week', sub: 'Java 11 to 21, Spring Boot 2 to 3',
          text: 'I led the upgrade of ten microservices to Java 21 and Spring Boot 3, along with a shared CI/CD template so every service builds and deploys the same way.',
          stat: ['Java 11', 'Java 21', '10 microservices in one week'], chips: ['Java 21', 'Spring Boot 3', 'GitLab CI/CD'] }
      ]
    },
    {
      id: 'data', nav: 'Data & IoT', plate: 'Data &<br>IoT',
      c1: '#74836b', c2: '#4f5c49', accent: '#a9c79a',
      title: 'Data & IoT',
      tag: 'Many sensors, one clear picture',
      list: ['Sensor health rules', 'Azure Stream Analytics', '.NET REST APIs', 'PostgreSQL and TimescaleDB', 'Tested before release'],
      intro: 'Work on a building-analytics platform on Azure, where every sensor reading has to arrive, make sense and load quickly.',
      projects: [
        { scene: 'sensors', label: 'Monitoring', name: 'Which sensors can you believe?', sub: 'Per-point sensor health',
          text: 'A silent sensor and a broken one look the same on a chart. This engine marks every point as healthy, offline, stale, stuck or invalid, refreshes each hour, and serves the result through a paged API.',
          stat: ['174', 'database tests', 'plus 102 unit tests, all passing'], chips: ['.NET 10', 'PostgreSQL', 'pg_cron'] },
        { scene: 'stream', label: 'Streaming', name: 'Waiting for late data', sub: 'Real-time telemetry',
          text: 'Readings that arrived a little late were being thrown away. I measured the delay, then widened the late-arrival window from 5 to 240 seconds. Most of the lost data came back.',
          stat: ['11.6%', '2.2%', 'missing telemetry on one gateway, in DEV'], chips: ['Azure Stream Analytics', 'Azure', 'Measurement'] },
        { scene: 'race', label: 'Databases', name: 'Two minutes to under a second', sub: 'Slow database queries',
          text: 'The slowest query took 128.7 seconds, and some requests hit the gateway timeout. Partial indexes and set-based rewrites brought it down to 0.61 seconds.',
          stat: ['128.7 s', '0.61 s', 'slowest query, measured in DEV'], chips: ['Partial indexes', 'SQL rewrites', 'PostgreSQL'] }
      ]
    },
    {
      id: 'automation', nav: 'Automation', plate: 'Automation<br>& AI',
      c1: '#a4552f', c2: '#7a3b1f', accent: '#f0a077',
      title: 'Automation & AI',
      tag: 'My favourite kind of work',
      list: ['Slack bots people use daily', 'LLM gateways with human review', 'AI agents that read logs', 'Python migration scripts', 'Less manual work'],
      intro: 'Take something manual and annoying, and turn it into a system that runs by itself. This is where I started, and still what I enjoy most.',
      projects: [
        { scene: 'poll', label: 'Internship build', name: 'SmartMeal', sub: 'Slack and Zomato lunch polls',
          text: 'Someone used to ask about 70 people what they wanted for lunch, one by one. SmartMeal posts a scheduled poll in Slack, counts the votes and hands over the final order.',
          stat: ['~45 min', '0', 'of daily admin work'], chips: ['Node.js', 'MongoDB', 'Slack API', 'Zomato API'] },
        { scene: 'agent', label: 'AI agent', name: 'An agent that reads the logs', sub: 'Root-cause analysis',
          text: 'I extended a LangChain agent that studies logs next to the source code and reports the likely root cause. My part added AWS CloudWatch as a source, with 17 automated tests.',
          stat: ['Logs', 'Cause', 'found from logs and source code'], chips: ['Python', 'LangChain', 'CloudWatch'] },
        { scene: 'gateway', label: 'LLM integration', name: 'AI with a human safety net', sub: 'Gateway for insurance operations',
          text: 'I built a Spring Boot gateway that links an operations platform to an LLM service, with human review as the fallback. A separate check compares names the LLM finds in documents with the policy data.',
          stat: ['Unsure?', 'Ask a human', 'human review is the fallback'], chips: ['Java', 'Spring Boot', 'LLM'] },
        { scene: 'migrate', label: 'Cadence R&D', name: '500 documents, moved by scripts', sub: 'HTML to Confluence migration',
          text: 'Python scripts moved more than 500 HTML documents into Confluence with nothing lost. A companion tool sorted the content by topic with 99% accuracy.',
          stat: ['500+', 'documents', 'moved with 100% data integrity'], chips: ['Python', 'Confluence API', 'JavaScript'] }
      ]
    }
  ],

  story: [
    { year: 2026, range: 'Aug 2025 — Now', role: 'Backend Software Engineer', at: 'CoreValue Technologies, Noida', glow: ['#5a2f1a', '#20273f'], glowLight: ['#f0a77c', '#b9c6e6'],
      points: ['Building Java and Spring Boot services for BirdsEyeView, an insurance risk-analytics platform serving the Lloyd\'s market.', 'Cut query time on key workloads by about half, and built alerting that watches 16 services.', 'Also working on IoT data, LLM integrations and platform upgrades.'] },
    { year: 2025, range: 'Mar 2025 — Aug 2025', role: 'Software Engineer Intern', at: 'CoreValue Technologies, Noida', glow: ['#3c3f2c', '#3b2232'], glowLight: ['#b9cf9a', '#e8b7c4'],
      points: ['Worked on a Slack poll system that handles daily food orders for about 70 people.', 'Connected the Slack and Zomato APIs, with scheduled polls and automatic vote counts.'] },
    { year: 2024, range: 'Jul 2024 — Dec 2024', role: 'R&D Trainee', at: 'Cadence Design Systems, Noida', glow: ['#22344f', '#4a2a1a'], glowLight: ['#a9c2ea', '#f2bd94'],
      points: ['Wrote Python scripts on the Confluence API to move and reshape documentation with no data loss.', 'Built a pipeline that sorts HTML documents by topic with 99% accuracy.'] },
    { year: 2021, range: 'Oct 2021 — Jun 2025', role: 'B.Tech, Computer Science', at: 'Galgotias University, Greater Noida', glow: ['#4b3820', '#1f3a36'], glowLight: ['#ecc983', '#b5d3cb'],
      points: ['Studied computer science, and built a library management system in C++.', 'Finished with a CGPA of 9.20 out of 10.'] }
  ]
};
