import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ValidationPipe,
  UsePipes,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';
import { TasksService } from './tasks.service';
import { CreateTaskDto, UpdateTaskDto } from './dto';
import { Task } from './task.entity';

@ApiTags('tasks')
@Controller('tasks')
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new task' })
  @ApiBody({ type: CreateTaskDto })
  @ApiResponse({
    status: 201,
    description: 'The task has been successfully created.',
    type: Task,
  })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  async create(@Body() createTaskDto: CreateTaskDto): Promise<Task> {
    return await this.tasksService.create(createTaskDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tasks' })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Number of tasks to return',
    example: 10,
  })
  @ApiQuery({
    name: 'offset',
    required: false,
    type: Number,
    description: 'Number of tasks to skip',
    example: 0,
  })
  @ApiResponse({
    status: 200,
    description: 'Return all tasks.',
    type: [Task],
  })
  async findAll(
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
  ): Promise<Task[]> {
    if (limit !== undefined || offset !== undefined) {
      return await this.tasksService.findWithPagination(limit, offset);
    }
    return await this.tasksService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a task by id' })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'Task UUID',
    example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
  })
  @ApiResponse({
    status: 200,
    description: 'Return the task.',
    type: Task,
  })
  @ApiResponse({ status: 404, description: 'Task not found.' })
  async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<Task> {
    return await this.tasksService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a task' })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'Task UUID',
    example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
  })
  @ApiBody({ type: UpdateTaskDto })
  @ApiResponse({
    status: 200,
    description: 'The task has been successfully updated.',
    type: Task,
  })
  @ApiResponse({ status: 404, description: 'Task not found.' })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateTaskDto: UpdateTaskDto,
  ): Promise<Task> {
    return await this.tasksService.update(id, updateTaskDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a task' })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'Task UUID',
    example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
  })
  @ApiResponse({
    status: 204,
    description: 'The task has been successfully deleted.',
  })
  @ApiResponse({ status: 404, description: 'Task not found.' })
  async remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return await this.tasksService.remove(id);
  }

  @Get('stats/count')
  @ApiOperation({ summary: 'Get total number of tasks' })
  @ApiResponse({
    status: 200,
    description: 'Return the total count of tasks.',
    schema: {
      type: 'object',
      properties: {
        count: {
          type: 'number',
          example: 42,
        },
      },
    },
  })
  async getCount(): Promise<{ count: number }> {
    const count = await this.tasksService.count();
    return { count };
  }

  @Get('stats/overview')
  @ApiOperation({ summary: 'Get task statistics overview' })
  @ApiResponse({
    status: 200,
    description: 'Return task statistics by status.',
    schema: {
      type: 'object',
      properties: {
        total: { type: 'number', example: 100 },
        byStatus: {
          type: 'object',
          properties: {
            'To Do': { type: 'number', example: 40 },
            'In Progress': { type: 'number', example: 30 },
            'Done': { type: 'number', example: 30 },
          },
        },
      },
    },
  })
  async getStats(): Promise<{ total: number; byStatus: Record<string, number> }> {
    return await this.tasksService.getTaskStats();
  }
}
