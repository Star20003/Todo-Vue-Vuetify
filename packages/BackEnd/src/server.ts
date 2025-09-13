import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import type { Task } from '@core';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const port = 3000;

app.use(cors());
const Tasks: Task[] = [
  {
    id: uuidv4(),
    type: 'SingleDay',
    title: 'نوبت دکتر',
    dateOnly: new Date('2025-08-04'),
    done: false,
    priority: 'زیاد',
    category: ['سلامتی', 'شخصی'],
    description: 'پیگیری وضعیت سلامتی و معاینه دوره‌ای'
  },
  {
    id: uuidv4(),
    type: 'FixedTime',
    title: 'باشگاه',
    dateTime: new Date('2025-08-05T17:00:00'),
    done: true,
    priority: 'متوسط',
    category: ['سلامتی'],
    description: 'تمرینات پا برای افزایش قدرت و استقامت',
    reminder: 5
  },
  {
    id: uuidv4(),
    type: 'TimeRanged',
    title: 'کار روی پروژه',
    startsAt: new Date('2025-08-06T10:00:00'),
    endsAt: new Date('2025-08-07T18:00:00'),
    reputation: [0, 1, 2, 3, 4],
    done: false,
    priority: 'کم',
    category: ['کاری'],
    description: 'تکمیل بخش validation فرم ها',
  }
];

const icons : string[] = [
    "mdi-briefcase",
    "mdi-school",
    "mdi-heart",
    "mdi-dumbbell",
    "mdi-star",
    "mdi-note",
    "mdi-check-circle"
]

app.use(express.json());


app.post('/api/submit', (req: Request, res: Response) => {
  const receivedTask = req.body as Task;

  receivedTask.id ??= uuidv4();

  const index = Tasks.findIndex(t => t.id === receivedTask.id);

  if (index >= 0) {
    Tasks[index] = receivedTask;
  } else {
    Tasks.push(receivedTask);
  }

  const success = Math.random() > 0.5;

  if (success) {
    res.status(200).json(receivedTask);
  } else {
    res.status(500).json({ message: "Something went wrong." });
  }
});


app.get('/api/list', async (req: Request, res: Response) => {
  await new Promise(resolve => setTimeout(resolve, 1500));
  res.status(200).json(Tasks);
})

app.get('/api/filteredlist', (req: Request, res: Response) => {
  const filter = req.query.filter as string | undefined

  let filtered = Tasks

  if (filter && filter !== 'all') {
    if (filter === 'today') {
      const today = new Date();
      const todayDate = today.getFullYear() + '-' + (today.getMonth() + 1).toString().padStart(2, '0') + '-' + today.getDate().toString().padStart(2, '0');

      filtered = Tasks.filter(task => {
        let taskDate: Date | undefined;

        if (task.type === 'SingleDay' && task.dateOnly) taskDate = new Date(task.dateOnly);
        if (task.type === 'FixedTime' && task.dateTime) taskDate = new Date(task.dateTime);
        if (task.type === 'TimeRanged' && task.startsAt) taskDate = new Date(task.startsAt);

        if (!taskDate) return false;

        const tDate = taskDate.getFullYear() + '-' + (taskDate.getMonth() + 1).toString().padStart(2, '0') + '-' + taskDate.getDate().toString().padStart(2, '0');

        return tDate === todayDate;
      });
    }

    if (filter === 'undone') {
      filtered = Tasks.filter(task => task.done === false)
    }

    if (filter === 'highPriority') {
      filtered = Tasks.filter(task => task.priority === 'زیاد')
    }

    if (filter === 'singleday') {
      filtered = Tasks.filter(task => task.type === 'SingleDay')
    }
  }

  res.status(200).json(filtered)
})

app.post('/api/iconsubmit', (req: Request, res: Response) => {
  const icon = req.body.icon as string
  icons.push(icon);
  res.sendStatus(200);
});

app.get('/api/iconslist', (req: Request, res: Response) => {
  res.status(200).json(icons);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
