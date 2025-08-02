// This file exports TypeScript interfaces and types used throughout the application, enhancing type safety.

export interface User {
    id: number;
    username: string;
    email: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Task {
    id: number;
    title: string;
    description: string;
    userId: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface Comment {
    id: number;
    taskId: number;
    userId: number;
    content: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Attachment {
    id: number;
    taskId: number;
    filename: string;
    url: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface AuthResponse {
    token: string;
    user: User;
}