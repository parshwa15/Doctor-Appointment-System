import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config(); // Load environment variables from .env file


const app = express(); // Create an instance of the Express application
const PORT = process.env.PORT || 5000;    // defining the port no 

// Enable CORS for all routes
app.use(cors());

// Middleware to parse JSON bodies
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, Doctor Appointment System!');
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});
