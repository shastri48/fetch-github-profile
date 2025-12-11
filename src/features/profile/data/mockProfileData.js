/**
 * Mock profile data extracted from GitHub profile screenshot
 * Contains user information, repositories, contributions, and activity data
 */
export const mockProfileData = {
  user: {
    name: 'Shreeram Kushwaha',
    username: 'shreeramk',
    avatar: 'https://avatars.githubusercontent.com/u/5489153', // placeholder
    role: 'Director of Engineering',
    organization: 'UptimeAI',
    bio: 'Python enthusiast, Javascript, Node.JS, MongoDB, Influx DB, TimescaleDB, Streamsets, Kafka, AWS, Azure, HTML5, CSS',
    followers: 11,
    following: 3,
    location: 'Bangalore, India',
    email: 'kushwaha.shreeram@gmail.com',
    website: 'http://shreeramk.com',
    twitter: '@pom_fret',
    linkedAccounts: [
      { platform: 'LinkedIn', username: 'in/shreeramkushwaha' }
    ],
    achievements: [
      { id: 1, icon: '🏆', name: 'Achievement 1' },
      { id: 2, icon: '🎯', name: 'Achievement 2' },
      { id: 3, icon: '⭐', name: 'Achievement 3' }
    ],
    organizations: [
      { id: 1, name: 'UptimeAI', avatar: 'https://avatars.githubusercontent.com/u/5489153' }
    ]
  },
  
  contributedRepositories: [
    { owner: 'UptimeAI', name: 'uptime_webapp' },
    { owner: 'UptimeAI', name: 'uptime_server' },
    { owner: 'UptimeAI', name: 'uptime_ml' },
    { owner: 'timescale', name: 'timescaledb' },
    { owner: 'apache', name: 'kafka' },
    { owner: 'mongodb', name: 'mongo' },
    { owner: 'influxdata', name: 'influxdb' },
    { owner: 'streamsets', name: 'datacollector' },
    { owner: 'nodejs', name: 'node' },
    { owner: 'python', name: 'cpython' },
    { owner: 'aws', name: 'aws-sdk-js' },
    { owner: 'Azure', name: 'azure-sdk-for-python' },
    { owner: 'facebook', name: 'react' }
  ],
  
  repositories: {
    total: 31,
    popular: [
      {
        id: 1,
        name: 'Complete-Python-3-Bootcamp',
        description: 'Course Files for Complete Python 3 Bootcamp Course on Udemy',
        forkedFrom: 'Pierian-Data/Complete-Python-3-Bootcamp',
        language: 'Jupyter Notebook',
        visibility: 'Public',
        stars: 0,
        forks: 0
      },
      {
        id: 2,
        name: 'flutter_login_ui',
        description: 'Forked from MarcusNg/flutter_login_ui',
        url: 'https://youtu.be/l6qjfPak2',
        language: 'Dart',
        visibility: 'Public',
        stars: 0,
        forks: 0
      },
      {
        id: 3,
        name: 'gitignore',
        description: 'A collection of useful .gitignore templates',
        forkedFrom: 'github/gitignore',
        language: null,
        visibility: 'Public',
        stars: 0,
        forks: 0
      },
      {
        id: 4,
        name: 'node-opcua-logger',
        description: 'An OPCUA Client for logging data to InfluxDB 🔌 📊',
        forkedFrom: 'cesmateam/node-opcua-logger',
        language: 'JavaScript',
        visibility: 'Public',
        stars: 0,
        forks: 0
      },
      {
        id: 5,
        name: 'kafkajs',
        description: 'A modern Apache Kafka client for node.js',
        forkedFrom: 'tulios/kafkajs',
        language: 'JavaScript',
        visibility: 'Public',
        stars: 0,
        forks: 0
      },
      {
        id: 6,
        name: 'node-opcua-1',
        description: 'an implementation of a OPC UA stack fully written in javascript and nodejs',
        forkedFrom: 'node-opcua/node-opcua',
        language: 'TypeScript',
        visibility: 'Public',
        stars: 0,
        forks: 0
      }
    ]
  },
  
  contributions: {
    total: 1753,
    year: 2024,
    graph: generateContributionGraph()
  },
  
  activity: {
    overview: {
      commits: 83,
      pullRequests: 0,
      issues: 0,
      codeReview: 0
    },
    recent: [
      {
        type: 'pullRequests',
        count: 29,
        repositories: 5,
        date: 'October 2025',
        items: [
          {
            repo: 'UptimeAI/uptime_webapp',
            status: 'merged',
            count: 10
          },
          {
            repo: 'UptimeAI/uptime_ml',
            status: 'open',
            count: 5
          },
          {
            repo: 'UptimeAI/uptime_scripts',
            status: 'merged',
            count: 8
          },
          {
            repo: 'UptimeAI/uptime_engine',
            status: 'merged',
            count: 3
          },
          {
            repo: 'UptimeAI/uptime_ml_encrypted',
            status: 'merged',
            count: 3
          }
        ]
      }
    ]
  }
};

/**
 * Generates contribution graph data for the year
 * Returns array of weeks with daily contribution counts
 */
function generateContributionGraph() {
  const weeks = [];
  const months = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
  
  // Generate 52 weeks of data
  for (let week = 0; week < 52; week++) {
    const days = [];
    for (let day = 0; day < 7; day++) {
      // Random contribution count (0-10) with some pattern
      const count = Math.random() > 0.3 ? Math.floor(Math.random() * 10) : 0;
      days.push({
        date: new Date(2024, 0, week * 7 + day),
        count: count,
        level: getContributionLevel(count)
      });
    }
    weeks.push(days);
  }
  
  return { weeks, months };
}

/**
 * Determines contribution level based on count
 * @param {number} count - Number of contributions
 * @returns {number} Level from 0-4
 */
function getContributionLevel(count) {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 8) return 3;
  return 4;
}
