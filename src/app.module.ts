import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksModule } from './tasks/tasks.module';
import { Task } from './tasks/task.entity';
import { TasksService } from './tasks/tasks.service';
import { seedTasks, generateSeedTasks } from './tasks/seed-data';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'tasks.db',
      entities: [Task],
      synchronize: true, // Don't use this in production
      logging: false,
    }),
    TasksModule,
  ],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly tasksService: TasksService) {}

  async onModuleInit() {
    // Seed database with initial data for testing
    const existingTasks = await this.tasksService.count();
    
    if (existingTasks === 0) {
      console.log('Seeding database with initial tasks...');
      
      // Add basic seed tasks
      for (const taskData of seedTasks) {
        await this.tasksService.create(taskData);
      }
      
      // Add additional tasks for performance testing (100 tasks)
      const performanceTasks = generateSeedTasks(90);
      for (const taskData of performanceTasks) {
        await this.tasksService.create(taskData);
      }
      
      console.log('Database seeded with 100 tasks for testing');
    }
  }
}