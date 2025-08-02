import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Task } from '../tasks/task.entity';

@Entity('comments')
export class Comment {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('text')
    content: string;

    @ManyToOne(() => Task, task => task.comments)
    @JoinColumn({ name: 'taskId' })
    task: Task;

    @Column()
    taskId: string;

    @ManyToOne(() => User, user => user.comments)
    @JoinColumn({ name: 'authorId' })
    author: User;

    @Column()
    authorId: string;

    @CreateDateColumn()
    createdAt: Date;
}