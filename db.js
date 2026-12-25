const { Pool } = require('pg');
require('dotenv').config(); 

// DATABASE_URL (used by Neon) wins; otherwise the separate DB_* values are used.
function getConnection() {
    if (process.env.DATABASE_URL) {
        const url = new URL(process.env.DATABASE_URL);
        const host = url.hostname;
        // SSL is set below, with the server's certificate always checked.
        url.searchParams.delete('sslmode');
        url.searchParams.delete('channel_binding');
        return { host, config: { connectionString: url.toString() } };
    }
    return {
        host: process.env.DB_HOST,
        config: {
            user: process.env.DB_USER,
            host: process.env.DB_HOST,
            database: process.env.DB_DATABASE,
            password: process.env.DB_PASSWORD,
            port: process.env.DB_PORT,
        },
    };
}

const { host, config } = getConnection();

// Hosted databases such as Neon need SSL; a database on this computer does not.
const isLocal = ['localhost', '127.0.0.1', '[::1]', '::1'].includes(host);

const pool = new Pool({ ...config, ssl: !isLocal });

// Neon closes idle connections when it goes to sleep. Without this handler
// that would crash the app; the pool opens a new connection when needed.
pool.on('error', (error) => {
    console.error('Idle database connection closed:', error.message);
});

module.exports = pool;
