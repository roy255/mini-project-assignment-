const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const promisePool = pool.promise();

// Initialize the Database and Table if they don't exist
const initializeDB = async () => {
    try {
        // Create DB if not exists (Requires another connection without DB specified first)
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD
        }).promise();
        
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);
        await connection.end();

        // Create User Table
        const createUserTableQuery = `
            CREATE TABLE IF NOT EXISTS User (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(255) NOT NULL UNIQUE,
                password_hash VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;
        await promisePool.query(createUserTableQuery);

        // Drop existing Task table to apply new schema
        await promisePool.query('DROP TABLE IF EXISTS Task');

        // Create Task Table with Foreign Key
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS Task (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                title VARCHAR(255) NOT NULL,
                description TEXT NOT NULL,
                status VARCHAR(50) DEFAULT 'Pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES User(id) ON DELETE CASCADE
            )
        `;
        await promisePool.query(createTableQuery);
        console.log("Database, User, & Task tables initialized successfully");
    } catch (err) {
        console.error("Error initializing database:", err);
    }
};

initializeDB();

module.exports = promisePool;
