import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskStatus } from './task.entity';
import { CreateTaskDto, UpdateTaskDto } from './dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const task = this.taskRepository.create(createTaskDto);
    return await this.taskRepository.save(task);
  }

  async findAll(): Promise<Task[]> {
    return await this.taskRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Task> {
    const task = await this.taskRepository.findOne({ where: { id } });
    
    if (!task) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }
    
    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto): Promise<Task> {
    const task = await this.findOne(id);
    
    // Merge the updates into the existing task
    Object.assign(task, updateTaskDto);
    
    return await this.taskRepository.save(task);
  }

  async remove(id: string): Promise<void> {
    const result = await this.taskRepository.delete(id);
    
    if (result.affected === 0) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }
  }

  async count(): Promise<number> {
    return await this.taskRepository.count();
  }

  async findWithPagination(limit: number = 10, offset: number = 0): Promise<Task[]> {
    return await this.taskRepository.find({
      order: { createdAt: 'DESC' },
      take: Math.min(limit, 100), // Limit maximum to prevent performance issues
      skip: offset,
      cache: true, // Enable query caching for better performance
    });
  }

  async findByStatus(status: TaskStatus): Promise<Task[]> {
    return await this.taskRepository.find({
      where: { status },
      order: { createdAt: 'DESC' },
      cache: true,
    });
  }

  async getTaskStats(): Promise<{ total: number; byStatus: Record<TaskStatus, number> }> {
    const total = await this.taskRepository.count();
    
    const byStatus = {} as Record<TaskStatus, number>;
    for (const status of Object.values(TaskStatus)) {
      byStatus[status] = await this.taskRepository.count({ where: { status } });
    }
    
    return { total, byStatus };
  }
}
