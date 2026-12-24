
# Umoja Community API

A backend REST API for managing users, communities, and community memberships. Built with NestJS, TypeScript, and MongoDB as part of the PLP Full Stack Software Engineering programme.

## Project Overview

Umoja Community provides a foundation for connecting people through technology, learning, collaboration, and shared interests.

The API supports user registration, community creation, membership management, data validation, and database-level duplicate protection.

## Technologies Used

- NestJS
- TypeScript
- MongoDB
- Mongoose
- class-validator
- class-transformer
- Vitest

## Features

### Users
- Create users with name and email.
- Store an embedded user profile.
- Store an array of user skills.
- Retrieve a user by ID.
- No password field is stored.

### Communities
- Create communities.
- Generate unique slugs automatically from community names.
- Search communities using MongoDB text search.
- Retrieve communities by ID.
- Automatically register the community creator as an administrator.

### Memberships
- Add users to communities.
- Assign member and admin roles.
- Prevent duplicate memberships using a compound unique index.

### Validation and Error Handling
- Validate request bodies using DTOs.
- Reject invalid MongoDB ObjectIds with HTTP 400.
- Reject invalid request data with HTTP 400.
- Return HTTP 404 when a requested resource does not exist.
- Return HTTP 409 for duplicate database records.

## Project Structure

```text
src/
├── common/
│   ├── filters/
│   │   └── mongoose-exception.filter.ts
│   └── pipes/
│       └── parse-object-id.pipe.ts
├── core/
│   ├── users/
│   │   ├── dto/
│   │   ├── schemas/
│   │   ├── users.controller.ts
│   │   ├── users.module.ts
│   │   └── users.service.ts
│   ├── communities/
│   │   ├── dto/
│   │   ├── schemas/
│   │   ├── communities.controller.ts
│   │   ├── communities.module.ts
│   │   └── communities.service.ts
│   └── memberships/
│       ├── dto/
│       ├── schemas/
│       ├── memberships.module.ts
│       └── memberships.service.ts
├── app.module.ts
└── main.ts
```

## Installation

Clone the repository:

```bash
git clone https://github.com/josetawa33-de/full-stack-software-engineering.git
```

Navigate to the project:

```bash
cd full-stack-software-engineering/umoja-community
```

Install dependencies:

```bash
npm install
```

## MongoDB Configuration

Make sure MongoDB is installed and running.

The application uses the following default MongoDB connection:

```text
mongodb://127.0.0.1:27017/umoja_community
```

You can configure a different connection using the `MONGODB_URI` environment variable.

## Running the Application

Development mode:

```bash
npm run start:dev
```

Build:

```bash
npm run build
```

Run tests:

```bash
npm test
```

The API runs on:

```text
http://localhost:3000
```

All API routes use the `/api` prefix.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users | Create a user |
| GET | /api/users/:id | Retrieve a user |
| POST | /api/communities | Create a community |
| GET | /api/communities | Retrieve all communities |
| GET | /api/communities?search=technology | Search communities |
| GET | /api/communities/:id | Retrieve a community |
| POST | /api/communities/:id/members | Add a member |

## Example Requests

### Create a User

```json
{
  "name": "Joseph Tawa Samuel",
  "email": "joseph@example.com",
  "profile": {
    "bio": "Full Stack Software Engineering student",
    "location": "Kakuma, Kenya"
  },
  "skills": [
    "JavaScript",
    "Python",
    "Web Development"
  ]
}
```

### Create a Community

```json
{
  "name": "Kakuma Developers",
  "description": "A community for learning software development and technology.",
  "type": "Technology",
  "createdBy": "USER_OBJECT_ID"
}
```

### Add a Member

```json
{
  "userId": "USER_OBJECT_ID"
}
```

## Testing

The project uses Vitest for automated testing.

Run:

```bash
npm test
```

The implementation has been tested for:
- User and community API functionality.
- Community searching and retrieval.
- Automatic administrator membership.
- Membership creation.
- Duplicate membership protection.
- MongoDB ObjectId validation.
- Request validation.

## Author

**Joseph Tawa Samuel**

PLP Full Stack Software Engineering Programme

GitHub: [josetawa33-de](https://github.com/josetawa33-de)

## Licence

This project is developed for educational purposes as part of the PLP Full Stack Software Engineering programme.
