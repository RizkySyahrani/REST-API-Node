# Node API - Subscriber Management

A RESTful API for managing subscribers using Node.js, Express, and MongoDB.

## Tech Stack

- Node.js, Express.js, MongoDB, Mongoose, Nodemon

## Installation

```bash
npm install
```

Note: Ensure MongoDB is running before starting the server.

## Running the Project

```bash
npm run devStart
```

API runs on: **http://localhost:3000/subscribers**

## API Endpoints

- `GET /subscribers` - Get all subscribers
- `GET /subscribers/:id` - Get one subscriber
- `POST /subscribers` - Create subscriber
  - Body: `{ "name": "John", "subscribedToChannel": "YouTube" }`
- `PATCH /subscribers/:id` - Update subscriber
- `DELETE /subscribers/:id` - Delete subscriber

## Configuration

Create `.env` file:

```
MONGO_URI=mongodb://localhost/subscribers
```

## Notes

- Port: 3000
- MongoDB Port: 27017
- Required fields for POST: `name`, `subscribedToChannel`
