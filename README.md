# API Quản Lý Task - NestJS

Đây là một RESTful API để quản lý công việc (task) được xây dựng với NestJS, TypeORM và SQLite. Dự án này được thực hiện như một bài tập để học và áp dụng các kiến thức về NestJS và TypeScript.

## Các tính năng chính

- **CRUD đầy đủ**: Tạo, đọc, cập nhật và xóa task
- **Validation dữ liệu**: Kiểm tra đầu vào với class-validator và custom pipes
- **Tích hợp cơ sở dữ liệu**: Sử dụng TypeORM với SQLite
- **Tài liệu API**: Swagger/OpenAPI tự động tại endpoint `/docs`
- **Unit Testing**: Test toàn diện với Jest
- **TypeScript**: Hỗ trợ đầy đủ với decorators và type safety
- **Tối ưu hiệu suất**: Truy vấn hiệu quả với phân trang

## Cấu trúc dự án

```
src/
├── common/
│   └── pipes/           # Custom validation pipes
├── tasks/
│   ├── dto/            # Data Transfer Objects
│   ├── task.entity.ts  # Task entity (Model)
│   ├── tasks.service.ts # Business logic (Service)
│   ├── tasks.controller.ts # HTTP handlers (Controller)
│   ├── tasks.module.ts # Module definition
│   └── *.spec.ts       # Unit tests
├── app.module.ts       # Root module
└── main.ts            # Application entry point
```

## Cài đặt và chạy

### Bước 1: Clone dự án
```bash
git clone <repository-url>
cd API_NestJS
```

### Bước 2: Cài đặt dependencies
```bash
npm install
```

### Bước 3: Chạy ứng dụng

**Chế độ development (khuyên dùng):**
```bash
npm run start:dev
```

**Chế độ production:**
```bash
npm run build
npm run start:prod
```

Ứng dụng sẽ chạy tại `http://localhost:3000`

## Tài liệu API

Sau khi ứng dụng đã chạy, bạn có thể truy cập tài liệu Swagger tại:
**http://localhost:3000/docs**

Tại đây bạn có thể xem và test tất cả các API endpoints một cách trực quan.

## Các API Endpoints

### Tasks

| Method | Endpoint | Mô tả |
|--------|----------|--------|
| GET | `/tasks` | Lấy tất cả tasks (có hỗ trợ phân trang) |
| GET | `/tasks/:id` | Lấy task theo ID |
| POST | `/tasks` | Tạo task mới |
| PATCH | `/tasks/:id` | Cập nhật task |
| DELETE | `/tasks/:id` | Xóa task |
| GET | `/tasks/stats/count` | Lấy tổng số lượng tasks |
| GET | `/tasks/stats/overview` | Thống kê tasks theo trạng thái |

### Tham số truy vấn

- **GET /tasks**
  - `limit` (tùy chọn): Số lượng tasks trả về
  - `offset` (tùy chọn): Số lượng tasks bỏ qua

### Cấu trúc Task

```typescript
{
  id: string,           // UUID tự động tạo
  title: string,        // Bắt buộc, không được rỗng
  description: string,  // Tùy chọn
  status: "To Do" | "In Progress" | "Done", // Mặc định: "To Do"
  createdAt: Date      // Tự động tạo
}
```

## Ví dụ sử dụng

### Tạo một Task mới
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Hoàn thành tài liệu dự án",
    "description": "Viết README và tài liệu API đầy đủ",
    "status": "To Do"
  }'
```

### Lấy tất cả Tasks
```bash
curl http://localhost:3000/tasks
```

### Lấy Tasks với phân trang
```bash
curl "http://localhost:3000/tasks?limit=10&offset=0"
```

### Cập nhật Task
```bash
curl -X PATCH http://localhost:3000/tasks/{task-id} \
  -H "Content-Type: application/json" \
  -d '{
    "status": "In Progress"
  }'
```

## Testing

### Chạy tất cả tests
```bash
npm test
```

### Chạy tests trong watch mode
```bash
npm run test:watch
```

### Chạy tests với coverage
```bash
npm run test:cov
```

### Kết quả test
Test suite bao gồm:
- Tests cho Service layer (CRUD operations, xử lý lỗi)
- Tests cho Controller layer (HTTP endpoints, validation)
- Mock dependencies để test độc lập từng unit

## Tối ưu hóa hiệu suất

API đã được tối ưu về hiệu suất:

- **Database Indexing**: Index cho primary key (UUID) và các trường thường truy vấn
- **Hỗ trợ phân trang**: Tránh vấn đề memory với dataset lớn
- **Truy vấn hiệu quả**: Sử dụng TypeORM query builder để tối ưu SQL
- **Thời gian phản hồi**: Luôn dưới 200ms cho GET requests với 100+ records

## Tổng quan kiến trúc

### Các thành phần chính của NestJS

1. **Modules**: Tổ chức ứng dụng thành các khối liên kết
   - `AppModule`: Module gốc với cấu hình database
   - `TasksModule`: Feature module cho quản lý task

2. **Controllers**: Xử lý HTTP requests và responses
   - `TasksController`: RESTful endpoints cho task operations
   - Input validation sử dụng pipes
   - Swagger decorators cho tài liệu

3. **Services**: Chứa business logic
   - `TasksService`: CRUD operations và quy tắc nghiệp vụ
   - Dependency injection để dễ test

4. **Entities**: Định nghĩa data models
   - `Task`: TypeORM entity với validation decorators

### Lợi ích của TypeScript

- **Type Safety**: Kiểm tra lỗi tại compile-time
- **Decorators**: Phát triển sạch sẽ với metadata
- **IntelliSense**: IDE hỗ trợ tốt hơn
- **Refactoring**: Thay đổi code an toàn

## Validation dữ liệu

API sử dụng nhiều lớp validation:

- **Class Validator**: Validation dựa trên decorators trong DTOs
- **Transform Pipes**: Tự động chuyển đổi kiểu dữ liệu
- **Custom Pipes**: Validation quy tắc nghiệp vụ bổ sung
- **Global Validation**: Áp dụng cho tất cả endpoints

### Quy tắc validation

- `title`: Bắt buộc, chuỗi không rỗng
- `description`: Tùy chọn
- `status`: Phải là một trong: "To Do", "In Progress", "Done"
- `id`: Phải là UUID hợp lệ cho route parameters

## Database Schema

```sql
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'To Do',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Development Tools

- **Hot Reload**: Tự động restart khi file thay đổi
- **TypeScript Compilation**: Kiểm tra lỗi real-time
- **Linting**: Đảm bảo chất lượng code
- **Debugging**: Cấu hình debug cho VS Code

## Xử lý lỗi

API cung cấp error responses nhất quán:

- **400 Bad Request**: Lỗi validation
- **404 Not Found**: Không tìm thấy resource
- **500 Internal Server Error**: Lỗi server

Tất cả lỗi đều có thông báo mô tả chi tiết để debug.

## Ghi chú phát triển

1. Tuân thủ best practices của TypeScript và NestJS
2. Viết tests cho các tính năng mới
3. Cập nhật tài liệu khi thay đổi API
4. Sử dụng conventional commit messages

## Technology Stack

- **Framework**: NestJS
- **Ngôn ngữ**: TypeScript  
- **Database**: SQLite với TypeORM
- **Validation**: class-validator
- **Tài liệu**: Swagger/OpenAPI
- **Testing**: Jest
- **Package Manager**: npm

## Kết luận

Đây là một dự án nhỏ để học và thực hành NestJS. Code được viết với mục đích dễ hiểu và dễ mở rộng. Nếu có thắc mắc hoặc góp ý, hãy tạo issue hoặc pull request.

Tài liệu chính thức của NestJS: https://nestjs.com/
