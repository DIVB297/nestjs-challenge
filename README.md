# NestJS Technical Code Challenge

A **NestJS monorepo** backend system demonstrating microservices architecture with **Gateway** and **Authentication** services communicating via TCP.

## 🏗️ Project Architecture

```
apps/
├── gateway/                 # HTTP REST API Gateway
│   ├── src/
│   │   ├── auth/           # Auth endpoints
│   │   ├── networking/     # TCP communication service
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── tsconfig.app.json
├── authentication/         # Authentication Microservice
│   ├── src/
│   │   ├── user/          # User management (Controller, Service, Repository)
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── tsconfig.app.json
libs/
└── common/                # Shared utilities
    ├── src/
    │   ├── config/        # Configuration module
    │   ├── constants/     # Microservice patterns
    │   ├── decorators/    # Custom decorators
    │   ├── dto/          # Data Transfer Objects
    │   ├── guards/       # Auth guards
    │   └── interfaces/    # TypeScript interfaces
    └── tsconfig.lib.json
```

## 🚀 Features

### ✅ Mandatory Features
- **Modular NestJS Monorepo** with `apps/` structure
- **Controller → Service → Repository** pattern (no Clean/Hexagonal Architecture)
- **HTTP Gateway** (apps/gateway) handling all public API endpoints
- **Authentication Microservice** (apps/authentication) for user management
- **TCP Communication** between Gateway and Authentication service
- **MongoDB** with Mongoose for data persistence
- **class-validator** DTOs for request validation
- **Swagger API Documentation** with detailed schemas

### 🧩 Bonus Features
- **JWT-based Authentication** with login/register flow
- **Rate Limiting** with configurable throttling
- **Environment Configuration** with .env support
- **Docker Support** with docker-compose for complete setup
- **Health Checks** and microservice readiness
- **Centralized Error Handling**
- **TypeScript** with strict typing

## 📦 API Endpoints

### Base URL: `http://localhost:3000`
### Swagger Documentation: `http://localhost:3000/api`

| Method | Endpoint | Description | Authentication |
|--------|----------|-------------|----------------|
| `POST` | `/auth/register` | Register a new user | None |
| `POST` | `/auth/login` | User login | None |
| `GET` | `/auth/users` | Get all users | Bearer Token |

## 📋 API Payloads

### 1. Register User - `POST /auth/register`

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "username": "johndoe",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "_id": "64f8b2c4d12e5a001f123456",
  "email": "john.doe@example.com",
  "username": "johndoe",
  "createdAt": "2023-09-15T10:30:00.000Z",
  "updatedAt": "2023-09-15T10:30:00.000Z"
}
```

**Error Responses:**
- `400 Bad Request` - Validation errors
- `409 Conflict` - User already exists

---

### 2. Login User - `POST /auth/login`

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "64f8b2c4d12e5a001f123456",
    "email": "john.doe@example.com",
    "username": "johndoe",
    "createdAt": "2023-09-15T10:30:00.000Z",
    "updatedAt": "2023-09-15T10:30:00.000Z"
  }
}
```

**Error Response:**
- `401 Unauthorized` - Invalid credentials

---

### 3. Get All Users - `GET /auth/users`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
[
  {
    "_id": "64f8b2c4d12e5a001f123456",
    "email": "john.doe@example.com",
    "username": "johndoe",
    "createdAt": "2023-09-15T10:30:00.000Z",
    "updatedAt": "2023-09-15T10:30:00.000Z"
  },
  {
    "_id": "64f8b2c4d12e5a001f123457",
    "email": "jane.smith@example.com",
    "username": "janesmith",
    "createdAt": "2023-09-15T11:45:00.000Z",
    "updatedAt": "2023-09-15T11:45:00.000Z"
  }
]
```

**Error Response:**
- `401 Unauthorized` - Missing or invalid token

## 🛠️ Setup & Installation

### Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB** (v7 or higher)
- **npm** or **yarn**

### 1. Clone Repository
```bash
git clone <repository-url>
cd nestjs-challenge
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
```bash
# Copy environment template
cp .env.example .env

# Update .env file with your configurations (optional - defaults work for development)
```

### 4. Database Setup
```bash
# Option 1: Local MongoDB
brew services start mongodb-community

# Option 2: Docker MongoDB
docker run -d -p 27017:27017 --name nestjs-mongo mongo:7
```

### 5. Start Services

#### Quick Start (Recommended)
```bash
# Start both services with one command
npm run dev
```

#### Manual Start
```bash
# Terminal 1: Start Authentication Service
npm run start:auth

# Terminal 2: Start Gateway Service  
npm run start:gateway
```

#### Production Mode
```bash
# Build and start all services
npm run build
npm run start:prod
```

### 6. Verify Installation
```bash
# Check health endpoint
curl http://localhost:3000/health

# View Swagger documentation
open http://localhost:3000/api
```

## 🐳 Docker Setup

### Quick Start with Docker Compose
```bash
# Start all services (Gateway, Auth, MongoDB)
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Individual Service Docker Build
```bash
# Build Gateway
docker build -t nestjs-gateway .

# Build Authentication Service
docker build -f Dockerfile.auth -t nestjs-auth .
```

## 🔧 Environment Variables

### Database Configuration
```env
DATABASE_URL=mongodb://localhost:27017/nestjs-challenge
MONGO_DB_NAME=nestjs-challenge
```

### JWT Configuration
```env
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h
```

### Microservices Configuration
```env
AUTH_SERVICE_HOST=localhost
AUTH_SERVICE_PORT=3001
GATEWAY_PORT=3000
```

### Rate Limiting
```env
THROTTLE_TTL=60        # Time window in seconds
THROTTLE_LIMIT=10      # Max requests per window
```

### Application Settings
```env
NODE_ENV=development
LOG_LEVEL=debug
```

## 🏛️ Architecture Decisions

### 1. **Monorepo Structure**
- **apps/**: Contains microservices (gateway, authentication)
- **libs/**: Shared code and utilities
- Enables code reuse while maintaining service boundaries

### 2. **Communication Pattern**
- **TCP Messaging**: Reliable, efficient inter-service communication
- **NetworkingService**: Abstraction layer for microservice communication
- **Message Patterns**: Consistent contract between services

### 3. **Data Flow**
```
Client Request → Gateway (HTTP) → NetworkingService → Authentication Service (TCP) → MongoDB
```

### 4. **Security Model**
- **JWT Tokens**: Stateless authentication
- **Password Hashing**: bcryptjs with salt rounds
- **Rate Limiting**: Prevents abuse and DDoS
- **Validation**: class-validator for request sanitization

### 5. **Error Handling**
- **Centralized Exception Filters**
- **Consistent Error Responses**
- **Microservice Error Propagation**
