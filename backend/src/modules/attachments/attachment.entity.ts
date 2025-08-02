import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, JoinColumn } from 'typeorm';
import { Task } from '../tasks/task.entity';

@Entity('attachments')
export class Attachment {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    filename: string;

    @Column()
    originalName: string;

    @Column()
    mimetype: string;

    @Column()
    size: number;

    @Column()
    path: string;

    @ManyToOne(() => Task, task => task.attachments)
    @JoinColumn({ name: 'taskId' })
    task: Task;

    @Column()
    taskId: string;

    @CreateDateColumn()
    uploadedAt: Date;
}