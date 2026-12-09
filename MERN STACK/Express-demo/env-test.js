import dotenv from 'dotenv';
dotenv.config();

console.log("Host: " ,process.env.DB_HOST);
console.log("Port: " ,process.env.DB_PORT);
console.log("Database: " ,process.env.DB_NAME);
console.log("username: " ,process.env.DB_USER);



