import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import type { Task } from '../../types/Types';

const app = express();
const port = 3000;

app.use(cors());
let Tasks: Task[] = [];
app.use(express.json());


app.post('/api/submit', (req: Request, res: Response) => {

  const receivedData = req.body;
  Tasks.push(receivedData);

  const success = Math.random() > 0.5;

  if (success) {
    res.status(200).json({ message: 'اطلاعات با موفقیت ذخیره شد' });
  } else {
    res.status(500).json({ message: 'خطا در ذخیره‌سازی اطلاعات' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
