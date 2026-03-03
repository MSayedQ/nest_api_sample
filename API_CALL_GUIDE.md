# Todo API — How to Call (Step-by-Step)

## Prerequisites

1. **Server running**: `npm run start:dev`
2. **Database ready**: `npm run prisma:migrate` (if not done)
3. **Valid JWT token** from login

---

## Step 1: Register or Login to Get a Token

### Register (first time)
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"secret123","name":"Test User"}'
```

### Login (get token)
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"secret123"}'
```

**Response** (copy the `access_token`):
```json
{
  "user": { "id": "...", "email": "test@example.com", ... },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxx.yyy"
}
```

---

## Step 2: Create a Todo (POST /todos)

### Correct way — with Bearer token

```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE" \
  -d '{"title":"My first todo","description":"Optional description","completed":false}'
```

### Minimal request (only `title` is required)

```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE" \
  -d '{"title":"Buy groceries"}'
```

---

## Common Mistakes That Cause 500 or 400 Errors

| Mistake | Fix |
|---------|-----|
| `Authorization: Bearer` without space before token | Use `Authorization: Bearer <space><token>` |
| Wrong header name | Must be `Authorization` (capital A) |
| Token from wrong user/session | Login again and use fresh token |
| Missing `Content-Type: application/json` | Add the header |
| Missing `title` in body | `title` is **required** |
| Extra fields in body | Only `title`, `description`, `completed` allowed |
| `completed` as string `"false"` | Use boolean `false` (no quotes) in JSON |

---

## Request Body Format (CreateTodoDto)

```json
{
  "title": "string (required)",
  "description": "string (optional)",
  "completed": false
}
```

- **title**: Required, must be a non-empty string
- **description**: Optional
- **completed**: Optional, must be `true` or `false` (boolean), not `"true"` as string

---

## Full Example (Copy & Paste)

Replace `YOUR_TOKEN` with the actual token from login:

```bash
# 1. Login and save token
TOKEN=$(curl -s -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"secret123"}' \
  | grep -o '"access_token":"[^"]*"' | cut -d'"' -f4)

# 2. Create todo
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"My todo","description":"Some details","completed":false}'
```

---

## Other Todo Endpoints

| Method | Endpoint | Example |
|--------|----------|---------|
| GET | `/todos` | `curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/todos` |
| GET | `/todos/:id` | `curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/todos/uuid-here` |
| PATCH | `/todos/:id` | `curl -X PATCH -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"completed":true}' http://localhost:3000/todos/uuid-here` |
| DELETE | `/todos/:id` | `curl -X DELETE -H "Authorization: Bearer $TOKEN" http://localhost:3000/todos/uuid-here` |

---

## If You Still Get 500 Error

1. **Check server logs** — The terminal running `npm run start:dev` will show the actual error.
2. **Database migrated?** — Run `npx prisma migrate dev` if you haven't.
3. **User exists?** — Register first, then login to get a valid token.
4. **Token expired?** — JWT expires (default 7d). Login again.
