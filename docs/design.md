
# Umoja Community Platform
## Week 1 - System Design Document

## 1. User Stories

1. As a visitor, I want to view available communities so that I can discover communities that match my interests.

2. As a visitor, I want to search for communities by name so that I can find specific communities easily.

3. As a member, I want to join a community so that I can participate in community activities.

4. As a member, I want to view community details so that I can understand the purpose of a community.

5. As an administrator, I want to create communities so that people can establish new groups.

6. As an administrator, I want to update community information so that community details remain accurate.

7. As a member, I want to create posts so that I can share information and ideas with other members.

8. As a member, I want to comment on posts so that I can participate in discussions.

## 2. Roles

The Umoja Community Platform has two main roles.

### Admin

An administrator is responsible for managing the platform and its communities.

Responsibilities:
- Create new communities.
- Update community information.
- Delete inappropriate or inactive communities.
- Manage community members.
- Moderate posts and comments.

### Member

A member is a registered user who participates in communities.

Responsibilities:
- View available communities.
- Search for communities.
- Join communities.
- Create posts.
- Comment on posts.
- Participate in community discussions.

## 3. Entities

The system contains five main entities.

### 3.1 User

Represents a registered platform user.

Fields:
- id: Unique user identifier.
- fullName: User's full name.
- email: User's email address.
- password: Hashed user password.
- role: User role (Admin or Member).
- createdAt: Account creation date.

### 3.2 Community

Represents a group created on the platform.

Fields:
- id: Unique community identifier.
- name: Name of the community.
- description: Description of the community.
- type: Category or type of community.
- createdAt: Community creation date.

### 3.3 Membership

Represents the relationship between a user and a community.

Fields:
- id: Unique membership identifier.
- userId: Identifier of the user.
- communityId: Identifier of the community.
- joinedAt: Date the user joined.
- status: Membership status.

### 3.4 Post

Represents content shared within a community.

Fields:
- id: Unique post identifier.
- userId: Identifier of the author.
- communityId: Identifier of the community.
- content: Text content of the post.
- createdAt: Post creation date.

### 3.5 Comment

Represents a response to a post.

Fields:
- id: Unique comment identifier.
- postId: Identifier of the related post.
- userId: Identifier of the author.
- content: Comment text.
- createdAt: Comment creation date.

## 4. API Design

The platform will use REST API endpoints.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Retrieve all communities |
| GET | /api/communities?search=name | Search communities by name |
| GET | /api/communities/:id | Retrieve one community |
| POST | /api/communities | Create a new community |
| PUT | /api/communities/:id | Update a community |
| DELETE | /api/communities/:id | Delete a community |
| POST | /api/communities/:id/join | Join a community |
| GET | /api/users | Retrieve users |
| POST | /api/posts | Create a post |
| GET | /api/posts | Retrieve posts |

## 5. System Architecture

The application follows a modular architecture using NestJS.

### Controllers
Controllers receive HTTP requests, process incoming parameters and return responses.

### Services
Services contain the business logic and manage application data.

### Models and Interfaces
Interfaces define the structure of data used throughout the application.

### Modules
Modules organize related controllers and services into independent application features.

### Data Storage

During Week 1, community records will be stored in an in-memory array inside the CommunitiesService.

This storage is temporary. Data will be lost whenever the server restarts.

In the next development stage, MongoDB will replace the in-memory array. The controller will continue using the same service methods, so the API interface will remain unchanged.
