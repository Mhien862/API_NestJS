import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { Task, TaskStatus } from './task.entity';
import { CreateTaskDto, UpdateTaskDto } from './dto';

const mockTasksService = () => ({
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
  count: jest.fn(),
  findWithPagination: jest.fn(),
});

describe('TasksController', () => {
  let controller: TasksController;
  let tasksService: jest.Mocked<TasksService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [
        {
          provide: TasksService,
          useFactory: mockTasksService,
        },
      ],
    }).compile();

    controller = module.get<TasksController>(TasksController);
    tasksService = module.get(TasksService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new task', async () => {
      const createTaskDto: CreateTaskDto = {
        title: 'Test Task',
        description: 'Test Description',
      };

      const mockTask: Task = {
        id: 'test-id',
        title: 'Test Task',
        description: 'Test Description',
        status: TaskStatus.TODO,
        createdAt: new Date(),
      };

      tasksService.create.mockResolvedValue(mockTask);

      const result = await controller.create(createTaskDto);

      expect(tasksService.create).toHaveBeenCalledWith(createTaskDto);
      expect(result).toEqual(mockTask);
    });
  });

  describe('findAll', () => {
    it('should return all tasks when no pagination parameters provided', async () => {
      const mockTasks: Task[] = [
        {
          id: 'test-id-1',
          title: 'Task 1',
          description: 'Description 1',
          status: TaskStatus.TODO,
          createdAt: new Date(),
        },
        {
          id: 'test-id-2',
          title: 'Task 2',
          description: 'Description 2',
          status: TaskStatus.IN_PROGRESS,
          createdAt: new Date(),
        },
      ];

      tasksService.findAll.mockResolvedValue(mockTasks);

      const result = await controller.findAll();

      expect(tasksService.findAll).toHaveBeenCalled();
      expect(result).toEqual(mockTasks);
    });

    it('should return paginated tasks when pagination parameters provided', async () => {
      const mockTasks: Task[] = [
        {
          id: 'test-id-1',
          title: 'Task 1',
          description: 'Description 1',
          status: TaskStatus.TODO,
          createdAt: new Date(),
        },
      ];

      tasksService.findWithPagination.mockResolvedValue(mockTasks);

      const result = await controller.findAll(10, 0);

      expect(tasksService.findWithPagination).toHaveBeenCalledWith(10, 0);
      expect(result).toEqual(mockTasks);
    });
  });

  describe('findOne', () => {
    it('should return a task by id', async () => {
      const mockTask: Task = {
        id: 'test-id',
        title: 'Test Task',
        description: 'Test Description',
        status: TaskStatus.TODO,
        createdAt: new Date(),
      };

      tasksService.findOne.mockResolvedValue(mockTask);

      const result = await controller.findOne('test-id');

      expect(tasksService.findOne).toHaveBeenCalledWith('test-id');
      expect(result).toEqual(mockTask);
    });
  });

  describe('update', () => {
    it('should update a task', async () => {
      const updateTaskDto: UpdateTaskDto = {
        title: 'Updated Task',
        status: TaskStatus.IN_PROGRESS,
      };

      const mockTask: Task = {
        id: 'test-id',
        title: 'Updated Task',
        description: 'Test Description',
        status: TaskStatus.IN_PROGRESS,
        createdAt: new Date(),
      };

      tasksService.update.mockResolvedValue(mockTask);

      const result = await controller.update('test-id', updateTaskDto);

      expect(tasksService.update).toHaveBeenCalledWith('test-id', updateTaskDto);
      expect(result).toEqual(mockTask);
    });
  });

  describe('remove', () => {
    it('should delete a task', async () => {
      tasksService.remove.mockResolvedValue(undefined);

      await controller.remove('test-id');

      expect(tasksService.remove).toHaveBeenCalledWith('test-id');
    });
  });

  describe('getCount', () => {
    it('should return the count of tasks', async () => {
      tasksService.count.mockResolvedValue(5);

      const result = await controller.getCount();

      expect(tasksService.count).toHaveBeenCalled();
      expect(result).toEqual({ count: 5 });
    });
  });
});
