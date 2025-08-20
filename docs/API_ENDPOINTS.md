# SiSantri Backend API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
Currently, the API does not require authentication. In production, you should implement JWT or session-based authentication.

## Response Format
All API responses follow this standard format:

```json
{
  "success": true/false,
  "data": {...}, // Only present on successful operations
  "message": "Description of the operation result",
  "error": "Error details" // Only present on errors
}
```

## HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

---

## Division Endpoints

### Get All Divisions
```http
GET /api/divisions
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "uuid": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Programmer",
      "classes": [
        {
          "uuid": "550e8400-e29b-41d4-a716-446655440001",
          "name": "Web Development"
        }
      ]
    }
  ],
  "message": "Divisions retrieved successfully"
}
```

### Get Division by UUID
```http
GET /api/divisions/:uuid
```

**Parameters:**
- `uuid` (string) - Division UUID

**Response:**
```json
{
  "success": true,
  "data": {
    "uuid": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Programmer",
    "classes": [
      {
        "uuid": "550e8400-e29b-41d4-a716-446655440001",
        "name": "Web Development"
      }
    ]
  },
  "message": "Division retrieved successfully"
}
```

### Create Division
```http
POST /api/divisions
```

**Request Body:**
```json
{
  "name": "New Division"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "uuid": "550e8400-e29b-41d4-a716-446655440002",
    "name": "New Division"
  },
  "message": "Division created successfully"
}
```

### Update Division
```http
PUT /api/divisions/:uuid
```

**Parameters:**
- `uuid` (string) - Division UUID

**Request Body:**
```json
{
  "name": "Updated Division Name"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "uuid": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Updated Division Name"
  },
  "message": "Division updated successfully"
}
```

### Delete Division
```http
DELETE /api/divisions/:uuid
```

**Parameters:**
- `uuid` (string) - Division UUID

**Response:**
```json
{
  "success": true,
  "message": "Division deleted successfully"
}
```

---

## User Endpoints

### Get All Users
```http
GET /api/users
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "uuid": "550e8400-e29b-41d4-a716-446655440003",
      "fullname": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "address": "123 Main St",
      "roles": [
        {
          "role": {
            "uuid": "550e8400-e29b-41d4-a716-446655440004",
            "name": "mentor"
          }
        }
      ]
    }
  ],
  "message": "Users retrieved successfully"
}
```

### Get User by UUID
```http
GET /api/users/:uuid
```

**Parameters:**
- `uuid` (string) - User UUID

**Response:**
```json
{
  "success": true,
  "data": {
    "uuid": "550e8400-e29b-41d4-a716-446655440003",
    "fullname": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St",
    "roles": [
      {
        "role": {
          "uuid": "550e8400-e29b-41d4-a716-446655440004",
          "name": "mentor"
        }
      }
    ],
    "mentorOf": [
      {
        "uuid": "550e8400-e29b-41d4-a716-446655440001",
        "name": "Web Development",
        "division": {
          "uuid": "550e8400-e29b-41d4-a716-446655440000",
          "name": "Programmer"
        }
      }
    ]
  },
  "message": "User retrieved successfully"
}
```

### Create User
```http
POST /api/users
```

**Request Body:**
```json
{
  "fullname": "Jane Doe",
  "email": "jane@example.com",
  "password": "securepassword",
  "phone": "+1234567891",
  "address": "456 Oak St",
  "roleIds": [1, 2]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "uuid": "550e8400-e29b-41d4-a716-446655440005",
    "fullname": "Jane Doe",
    "email": "jane@example.com",
    "phone": "+1234567891",
    "address": "456 Oak St"
  },
  "message": "User created successfully"
}
```

### Update User
```http
PUT /api/users/:uuid
```

**Parameters:**
- `uuid` (string) - User UUID

**Request Body:**
```json
{
  "fullname": "Jane Smith",
  "phone": "+1234567892"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "uuid": "550e8400-e29b-41d4-a716-446655440005",
    "fullname": "Jane Smith",
    "email": "jane@example.com",
    "phone": "+1234567892",
    "address": "456 Oak St"
  },
  "message": "User updated successfully"
}
```

### Delete User
```http
DELETE /api/users/:uuid
```

**Parameters:**
- `uuid` (string) - User UUID

**Response:**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

## Class Endpoints

### Get All Classes
```http
GET /api/classes
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "uuid": "550e8400-e29b-41d4-a716-446655440001",
      "name": "Web Development",
      "division": {
        "uuid": "550e8400-e29b-41d4-a716-446655440000",
        "name": "Programmer"
      },
      "mentor": {
        "uuid": "550e8400-e29b-41d4-a716-446655440003",
        "fullname": "John Doe",
        "email": "john@example.com"
      }
    }
  ],
  "message": "Classes retrieved successfully"
}
```

### Get Class by UUID
```http
GET /api/classes/:uuid
```

**Parameters:**
- `uuid` (string) - Class UUID

**Response:**
```json
{
  "success": true,
  "data": {
    "uuid": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Web Development",
    "division": {
      "uuid": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Programmer"
    },
    "mentor": {
      "uuid": "550e8400-e29b-41d4-a716-446655440003",
      "fullname": "John Doe",
      "email": "john@example.com"
    },
    "schedules": [
      {
        "uuid": "550e8400-e29b-41d4-a716-446655440006",
        "date": "2024-01-15T00:00:00.000Z",
        "note": "Introduction to HTML",
        "session": {
          "uuid": "550e8400-e29b-41d4-a716-446655440007",
          "name": "Produktif 1",
          "startTime": "1970-01-01T07:00:00.000Z",
          "endTime": "1970-01-01T11:15:00.000Z"
        }
      }
    ]
  },
  "message": "Class retrieved successfully"
}
```

### Create Class
```http
POST /api/classes
```

**Request Body:**
```json
{
  "name": "Mobile Development",
  "divisionUuid": "550e8400-e29b-41d4-a716-446655440000",
  "mentorUuid": "550e8400-e29b-41d4-a716-446655440003"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "uuid": "550e8400-e29b-41d4-a716-446655440008",
    "name": "Mobile Development",
    "division": {
      "uuid": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Programmer"
    },
    "mentor": {
      "uuid": "550e8400-e29b-41d4-a716-446655440003",
      "fullname": "John Doe",
      "email": "john@example.com"
    }
  },
  "message": "Class created successfully"
}
```

### Update Class
```http
PUT /api/classes/:uuid
```

**Parameters:**
- `uuid` (string) - Class UUID

**Request Body:**
```json
{
  "name": "Advanced Web Development",
  "mentorUuid": "550e8400-e29b-41d4-a716-446655440005"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "uuid": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Advanced Web Development",
    "division": {
      "uuid": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Programmer"
    },
    "mentor": {
      "uuid": "550e8400-e29b-41d4-a716-446655440005",
      "fullname": "Jane Doe",
      "email": "jane@example.com"
    }
  },
  "message": "Class updated successfully"
}
```

### Delete Class
```http
DELETE /api/classes/:uuid
```

**Parameters:**
- `uuid` (string) - Class UUID

**Response:**
```json
{
  "success": true,
  "message": "Class deleted successfully"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error message"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error",
  "error": "Detailed error message"
}
```

---

## Notes

1. **UUID Usage**: All endpoints use UUIDs instead of numeric IDs for better security and scalability
2. **Relationships**: When creating or updating resources with relationships, use the UUID of the related resource
3. **Select Fields**: All responses only include necessary fields, excluding internal IDs
4. **Ordering**: List endpoints return data ordered by name (ascending) for better user experience
5. **Validation**: Input validation is performed on the server side
6. **Error Handling**: Comprehensive error handling with meaningful error messages 