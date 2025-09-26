# NestJS Challenge API - cURL Examples

## Health Check
```bash
curl -X GET http://localhost:3000/health
```

## Register a New User
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "username": "johndoe", 
    "password": "password123"
  }'
```

## Login User
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "password123"
  }'
```

**Save the access_token from the response for the next request**

## Get All Users (requires authentication)
```bash
curl -X GET http://localhost:3000/auth/users \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE"
```

## Example Complete Workflow

### 1. Check if service is running
```bash
curl -X GET http://localhost:3000/health
```

### 2. Register a user
```bash
TOKEN=$(curl -s -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "test123456"
  }' | jq -r '.email // empty')

echo "User registered: $TOKEN"
```

### 3. Login and get token
```bash
ACCESS_TOKEN=$(curl -s -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com", 
    "password": "test123456"
  }' | jq -r '.access_token // empty')

echo "Access Token: $ACCESS_TOKEN"
```

### 4. Get all users with authentication
```bash
curl -X GET http://localhost:3000/auth/users \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json"
```

## Error Examples

### Try to access protected route without token
```bash
curl -X GET http://localhost:3000/auth/users
# Should return 401 Unauthorized
```

### Try to register with invalid data
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "invalid-email",
    "username": "",
    "password": "123"
  }'
# Should return 400 Bad Request with validation errors
```

### Try to login with wrong credentials
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "wrongpassword"
  }'
# Should return 401 Unauthorized
```
