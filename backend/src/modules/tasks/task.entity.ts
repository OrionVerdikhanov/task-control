import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Comment } from '../comments/comment.entity';
import { Attachment } from '../attachments/attachment.entity';

export enum TaskStatus {
    NEW = 'new',
    IN_PROGRESS = 'in_progress',
    ON_REVIEW = 'on_review',
    COMPLETED = 'completed',
    CANCELLED = 'cancelled'
}

export enum TaskPriority {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
    URGENT = 'urgent'
}

@Entity('tasks')
export class Task {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column('text')
    description: string;

    @Column({
        type: 'enum',
        enum: TaskStatus,
        default: TaskStatus.NEW
    })
    status: TaskStatus;

    @Column({
        type: 'enum',
        enum: TaskPriority,
        default: TaskPriority.MEDIUM
    })
    priority: TaskPriority;

    @Column({ type: 'date' })
    dueDate: Date;

    @ManyToOne(() => User, user => user.createdTasks)
    @JoinColumn({ name: 'createdById' })
    createdBy: User;

    @Column()
    createdById: string;

    @ManyToOne(() => User, user => user.assignedTasks)
    @JoinColumn({ name: 'assignedToId' })
    assignedTo: User;

    @Column()
    assignedToId: string;

    @OneToMany(() => Comment, comment => comment.task)
    comments: Comment[];

    @OneToMany(() => Attachment, attachment => attachment.task)
    attachments: Attachment[];

    @Column({ nullable: true })
    completedAt: Date;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}