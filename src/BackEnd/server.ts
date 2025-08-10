// Importing required packages: Express for server
import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';

// This sets up the Express server to listen for requests on port 3000
const app = express();
const port = 3000;

// Enabling CORS to allow requests from different origins
app.use(cors());

// saving data received from the client
let Tasks: any[] = [];

// tells the app to automatically understand and parse incoming JSON data from requests
app.use(express.json());

// handles POST requests sent to '/api/submit'
app.post('/api/submit', (req: Request, res: Response) => {
  // Get and Save the received data into our local array
  const receivedData = req.body;
  Tasks.push(receivedData);

  // Generate a random success (true or false with 50% chance)
  const success = Math.random() > 0.5;

  if (success) {
    res.status(200).json({ message: 'اطلاعات با موفقیت ذخیره شد' });
  } else {
    res.status(500).json({ message: 'خطا در ذخیره‌سازی اطلاعات' });
  }
});

// Start the server and have it listen on the specified port
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 