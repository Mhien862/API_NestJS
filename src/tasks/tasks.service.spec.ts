import { Test, TestingModule } from "@nestjs/testing";
import { getRepositoryToken } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { NotFoundException } from "@nestjs/common";
import { TasksService } from "./tasks.service";
import { Task, TaskStatus } from "./task.entity";
import { CreateTaskDto, UpdateTaskDto } from "./dto";

// Mock repository
const mockTaskRepository = () => ({
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
  delete: jest.fn(),
  count: jest.fn(),
});

type MockRepository<T = any> = Partial<Record<keyof Repository<T>, jest.Mock>>;

describe("TasksService", () => {
  let service: TasksService;
  let taskRepository: MockRepository<Task>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        {
          provide: getRepositoryToken(Task),
          useFactory: mockTaskRepository,
        },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
    taskRepository = module.get<MockRepository<Task>>(getRepositoryToken(Task));
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("create", () => {
    it("should create a new task", async () => {
      const createTaskDto: CreateTaskDto = {
        title: "Test Task",
        description: "Test Description",
      };

      const mockTask: Task = {
        id: "test-id",
        title: "Test Task",
        description: "Test Description",
        status: TaskStatus.TODO,
        createdAt: new Date(),
      };

      taskRepository.create.mockReturnValue(mockTask);
      taskRepository.save.mockResolvedValue(mockTask);

      const result = await service.create(createTaskDto);

      expect(taskRepository.create).toHaveBeenCalledWith(createTaskDto);
      expect(taskRepository.save).toHaveBeenCalledWith(mockTask);
      expect(result).toEqual(mockTask);
    });
  });

  describe("findAll", () => {
    it("should return an array of tasks", async () => {
      const mockTasks: Task[] = [
        {
          id: "test-id-1",
          title: "Task 1",
          description: "Description 1",
          status: TaskStatus.TODO,
          createdAt: new Date(),
        },
        {
          id: "test-id-2",
          title: "Task 2",
          description: "Description 2",
          status: TaskStatus.IN_PROGRESS,
          createdAt: new Date(),
        },
      ];

      taskRepository.find.mockResolvedValue(mockTasks);

      const result = await service.findAll();

      expect(taskRepository.find).toHaveBeenCalledWith({
        order: { createdAt: "DESC" },
      });
      expect(result).toEqual(mockTasks);
    });
  });

  describe("findOne", () => {
    it("should return a task if found", async () => {
      const mockTask: Task = {
        id: "test-id",
        title: "Test Task",
        description: "Test Description",
        status: TaskStatus.TODO,
        createdAt: new Date(),
      };

      taskRepository.findOne.mockResolvedValue(mockTask);

      const result = await service.findOne("test-id");

      expect(taskRepository.findOne).toHaveBeenCalledWith({
        where: { id: "test-id" },
      });
      expect(result).toEqual(mockTask);
    });

    it("should throw NotFoundException if task not found", async () => {
      taskRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne("non-existent-id")).rejects.toThrow(
        new NotFoundException('Task with ID "non-existent-id" not found')
      );
    });
  });

  describe("update", () => {
    it("should update and return the task", async () => {
      const updateTaskDto: UpdateTaskDto = {
        title: "Updated Task",
        status: TaskStatus.IN_PROGRESS,
      };

      const existingTask: Task = {
        id: "test-id",
        title: "Test Task",
        description: "Test Description",
        status: TaskStatus.TODO,
        createdAt: new Date(),
      };

      const updatedTask: Task = {
        ...existingTask,
        ...updateTaskDto,
      };

      taskRepository.findOne.mockResolvedValue(existingTask);
      taskRepository.save.mockResolvedValue(updatedTask);

      const result = await service.update("test-id", updateTaskDto);

      expect(taskRepository.findOne).toHaveBeenCalledWith({
        where: { id: "test-id" },
      });
      expect(taskRepository.save).toHaveBeenCalledWith(updatedTask);
      expect(result).toEqual(updatedTask);
    });

    it("should throw NotFoundException if task not found during update", async () => {
      taskRepository.findOne.mockResolvedValue(null);

      await expect(
        service.update("non-existent-id", { title: "Updated" })
      ).rejects.toThrow(
        new NotFoundException('Task with ID "non-existent-id" not found')
      );
    });
  });

  describe("remove", () => {
    it("should delete the task successfully", async () => {
      taskRepository.delete.mockResolvedValue({ affected: 1 });

      await service.remove("test-id");

      expect(taskRepository.delete).toHaveBeenCalledWith("test-id");
    });

    it("should throw NotFoundException if task not found during deletion", async () => {
      taskRepository.delete.mockResolvedValue({ affected: 0 });

      await expect(service.remove("non-existent-id")).rejects.toThrow(
        new NotFoundException('Task with ID "non-existent-id" not found')
      );
    });
  });

  describe("count", () => {
    it("should return the total count of tasks", async () => {
      taskRepository.count.mockResolvedValue(5);

      const result = await service.count();

      expect(taskRepository.count).toHaveBeenCalled();
      expect(result).toBe(5);
    });
  });

  describe("findWithPagination", () => {
    it("should return paginated tasks", async () => {
      const mockTasks: Task[] = [
        {
          id: "test-id-1",
          title: "Task 1",
          description: "Description 1",
          status: TaskStatus.TODO,
          createdAt: new Date(),
        },
      ];

      taskRepository.find.mockResolvedValue(mockTasks);

      const result = await service.findWithPagination(10, 0);

      expect(taskRepository.find).toHaveBeenCalledWith({
        order: { createdAt: "DESC" },
        take: 10,
        skip: 0,
        cache: true,
      });
      expect(result).toEqual(mockTasks);
    });
  });
});
