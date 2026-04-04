import postgres from 'postgres';

// Create a single postgres connection instance to be shared across the app
// This prevents "prepared statement does not exist" errors in development
const sql = postgres(process.env.POSTGRES_URL!, { 
  ssl: 'require',
  max: 1, // Reduce connections in development
  idle_timeout: 20,
  connect_timeout: 10,
  max_lifetime: 300, // 5 minutes in seconds (not 60 * 5)
  onnotice: () => {}, // Suppress notices
  prepare: false, // Disable prepared statements in development to avoid errors
  fetch_types: false, // Disable type fetching for better performance
});

export default sql;
