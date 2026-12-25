const { Pool } = require('pg');
require('dotenv').config(); 

// Hosted databases such as Neon need SSL; a database on this computer does not.
const isLocal = ['localhost', '127.0.0.1', '::1'].includes(process.env.DB_HOST);

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    ssl: !isLocal,
});

// Neon closes idle connections when it goes to sleep. Without this handler
// that would crash the app; the pool opens a new connection when needed.
pool.on('error', (error) => {
    console.error('Idle database connection closed:', error.message);
});

module.exports = pool;
