import { TaskStatus } from './task.entity';

export const seedTasks = [
  {
    title: 'Set up development environment',
    description: 'Install Node.js, npm, and necessary development tools',
    status: TaskStatus.DONE,
  },
  {
    title: 'Design database schema',
    description: 'Create ERD and define table structures for the application',
    status: TaskStatus.DONE,
  },
  {
    title: 'Implement user authentication',
    description: 'Add JWT-based authentication system',
    status: TaskStatus.IN_PROGRESS,
  },
  {
    title: 'Create API documentation',
    description: 'Write comprehensive API documentation using Swagger',
    status: TaskStatus.IN_PROGRESS,
  },
  {
    title: 'Write unit tests',
    description: 'Create unit tests for all service methods and controllers',
    status: TaskStatus.TODO,
  },
  {
    title: 'Implement email notifications',
    description: 'Send email notifications for task updates and deadlines',
    status: TaskStatus.TODO,
  },
  {
    title: 'Add file upload functionality',
    description: 'Allow users to attach files to tasks',
    status: TaskStatus.TODO,
  },
  {
    title: 'Create dashboard analytics',
    description: 'Build charts and metrics for task completion rates',
    status: TaskStatus.TODO,
  },
  {
    title: 'Mobile app integration',
    description: 'Develop mobile app with API integration',
    status: TaskStatus.TODO,
  },
  {
    title: 'Performance optimization',
    description: 'Optimize database queries and implement caching',
    status: TaskStatus.TODO,
  },
];

// Generate additional tasks for performance testing
export const generateSeedTasks = (count: number) => {
  const tasks = [];
  const statuses = [TaskStatus.TODO, TaskStatus.IN_PROGRESS, TaskStatus.DONE];
  
  for (let i = 1; i <= count; i++) {
    tasks.push({
      title: `Performance Test Task ${i}`,
      description: `This is a test task number ${i} created for performance testing purposes. It contains enough text to simulate real-world usage.`,
      status: statuses[i % 3],
    });
  }
  
  return tasks;
};
