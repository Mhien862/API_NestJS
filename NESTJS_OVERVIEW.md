# NestJS Architecture Overview

## Giải thích các thành phần chính trong NestJS

### 1. Modules (Mô-đun)

**Vai trò:**
- Modules là đơn vị tổ chức cơ bản trong NestJS
- Mỗi module đóng gói một tập hợp các thành phần có liên quan (controllers, services, providers)
- Quản lý dependency injection và tạo ra cấu trúc modular cho ứng dụng

**Ví dụ trong dự án:**
```typescript
@Module({
  imports: [TypeOrmModule.forFeature([Task])],
  controllers: [TasksController],
  providers: [TasksService],
  exports: [TasksService],
})
export class TasksModule {}
```

**Lợi ích:**
- Tái sử dụng code
- Tách biệt các chức năng
- Dễ dàng kiểm thử và bảo trì
- Lazy loading modules khi cần thiết

### 2. Controllers (Bộ điều khiển)

**Vai trò:**
- Xử lý các HTTP requests từ client
- Định nghĩa các routes và endpoints
- Chuyển dữ liệu giữa client và service layer
- Xử lý validation và serialization

**Ví dụ trong dự án:**
```typescript
@Controller('tasks')
export class TasksController {
  @Get()
  async findAll(): Promise<Task[]> {
    return await this.tasksService.findAll();
  }

  @Post()
  async create(@Body() createTaskDto: CreateTaskDto): Promise<Task> {
    return await this.tasksService.create(createTaskDto);
  }
}
```

**Đặc điểm:**
- Sử dụng decorators (@Get, @Post, @Put, @Delete)
- Tự động parse request body, query parameters
- Tích hợp validation pipes
- Swagger documentation tự động

### 3. Services (Dịch vụ)

**Vai trò:**
- Chứa business logic của ứng dụng
- Thực hiện các thao tác với database
- Xử lý các quy tắc nghiệp vụ phức tạp
- Cung cấp abstraction layer cho data access

**Ví dụ trong dự án:**
```typescript
@Injectable()
export class TasksService {
  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const task = this.taskRepository.create(createTaskDto);
    return await this.taskRepository.save(task);
  }

  async findOne(id: string): Promise<Task> {
    const task = await this.taskRepository.findOne({ where: { id } });
    if (!task) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }
    return task;
  }
}
```

**Lợi ích:**
- Tách biệt business logic khỏi HTTP layer
- Dễ dàng unit testing
- Có thể tái sử dụng trong nhiều controllers
- Dependency injection tự động

## Cách NestJS sử dụng TypeScript

### 1. Decorators và Metadata

NestJS sử dụng TypeScript decorators để:
- Định nghĩa modules, controllers, services
- Cấu hình dependency injection
- Tự động sinh metadata cho Swagger
- Validation tự động

```typescript
// Decorators trong Entity
@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  @ApiProperty({ description: 'Task title' })
  title: string;
}

// Decorators trong DTO
export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'Task title' })
  title: string;
}
```

### 2. Type Safety

TypeScript cung cấp:
- Compile-time type checking
- IntelliSense và autocomplete
- Refactoring an toàn
- Interface contracts giữa các layers

```typescript
// Type-safe service methods
async findOne(id: string): Promise<Task> {
  // TypeScript đảm bảo return type đúng
}

// Type-safe DTOs
async create(createTaskDto: CreateTaskDto): Promise<Task> {
  // TypeScript validate input và output types
}
```

### 3. Dependency Injection

TypeScript metadata cho phép NestJS:
- Tự động resolve dependencies
- Constructor injection
- Interface-based programming

```typescript
@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>, // TypeScript biết đây là Task repository
  ) {}
}
```

### 4. Advanced TypeScript Features

- **Generics**: Cho repository patterns và DTOs
- **Union Types**: Cho enums (TaskStatus)
- **Optional Properties**: Cho update DTOs
- **Type Guards**: Cho validation
- **Mapped Types**: Cho utility types

```typescript
// Enum types
export enum TaskStatus {
  TODO = 'To Do',
  IN_PROGRESS = 'In Progress',
  DONE = 'Done',
}

// Optional properties trong Update DTO
export class UpdateTaskDto {
  @IsOptional()
  title?: string;

  @IsOptional()
  status?: TaskStatus;
}

// Generic repository usage
Repository<Task> // TypeScript biết đây là Task entity
```

## Lợi ích của việc sử dụng TypeScript trong NestJS

### 1. Development Experience
- Better IDE support
- Frühere Fehlererkennung (Early error detection)
- Intelligent code completion
- Automated refactoring

### 2. Code Quality
- Self-documenting code
- Fewer runtime errors
- Consistent APIs
- Better maintainability

### 3. Team Collaboration
- Clear contracts between components
- Easier onboarding
- Consistent coding patterns
- Better documentation

### 4. Production Benefits
- Fewer bugs in production
- Better performance (compile-time optimizations)
- Easier debugging
- Scalable architecture

## Kết luận

NestJS kết hợp sức mạnh của TypeScript với architecture patterns hiện đại để tạo ra:
- **Scalable applications**: Modular architecture
- **Type-safe development**: Compile-time checking
- **Developer productivity**: Decorators và metadata
- **Enterprise-ready**: Dependency injection và testing support

Việc sử dụng TypeScript không chỉ cải thiện developer experience mà còn đảm bảo code quality và maintainability trong dài hạn.
