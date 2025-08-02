# Task Control Platform

## Overview
This project is a task control platform built with TypeScript, Express, and Socket.io. It provides a RESTful API for managing users, tasks, comments, and attachments, along with real-time capabilities using WebSockets.

## Features
- User authentication and management
- Task creation, updating, and deletion
- Commenting on tasks
- File attachments for tasks and comments
- Real-time updates using Socket.io

## Technologies Used
- TypeScript
- Express
- Socket.io
- TypeORM (for database interaction)
- PostgreSQL (or any other database as configured)
- Docker (for containerization)

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- Docker and Docker Compose

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd task-control-platform/backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory and configure the necessary environment variables, such as:
   ```
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   DATABASE_URL=your_database_url
   ```

### Running the Application

#### Using Docker
1. Build and run the application using Docker Compose:
   ```
   docker-compose up --build
   ```

#### Without Docker
1. Start the server:
   ```
   npm run start
   ```

### API Documentation
Refer to the API documentation for details on the available endpoints and their usage.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.