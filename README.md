# Backend Project - Short Links and Notes

This is a simple backend project built with Node.js, Express, and MongoDB to practice backend fundamentals.

## Features

- User Authentication (JWT)
- Create Short Links or Notes
- Access, Edit, and Delete Links/Notes
- Visit Counter for Links

## Getting Started

### Prerequisites

- Node.js
- MongoDB
- Postman

### Installation

1. Clone the repository.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add the following environment variables:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=3000
   ```
4. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

All endpoints are designed to be tested with Postman.

### User Authentication

#### `POST /signup`

Create a new user account.

**Request Body:**

```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

#### `POST /signin`

Log in to an existing account and receive a JWT.

**Request Body:**

```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "token": "your_jwt_token"
}
```

### Links and Notes

_All of the following endpoints require authentication. Include the JWT in the `Authorization` header as a Bearer token._

#### `POST /create-site`

Create a short link for a URL or a note.

**Request Body (for a URL):**

```json
{
  "originalUrl": "https://www.google.com"
}
```

**Request Body (for a note):**

```json
{
  "content": "This is a test note."
}
```

**Response:**

```json
{
  "shortLink": "/generated_short_id"
}
```

#### `GET /:shortId`

Access a short link. If it's a URL, you will be redirected. If it's a note, the content will be displayed. This endpoint does not require authentication.

#### `PUT /edit-site/:id`

Update a link or note. The `:id` is the MongoDB ObjectId of the link.

**Request Body:**

```json
{
  "originalUrl": "https://www.new-url.com"
}
```

or

```json
{
  "content": "This is the updated note content."
}
```

#### `DELETE /delete-site/:id`

Delete a link or note. The `:id` is the MongoDB ObjectId of the link.

### Stats

#### `GET /stats/:id`

Get the visit count for a link. The `:id` is the MongoDB ObjectId of the link. This endpoint requires authentication.

**Response:**

```json
{
  "visits": 10
}
```
