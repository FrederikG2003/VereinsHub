import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum SessionType {
    TRAINING = 'Training',
    TOURNAMENT = 'Turnier',
    EXCURSION = 'Ausflug',
    MEETING = 'Versammlung',
}

export enum SessionStatus {
    PENDING = 'pending',
    APPROVED = 'approved',
    REJECTED = 'rejected',
}

@Entity()
export class TrainingSession {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column({ nullable: true })
    description: string;

    @Column({
        type: 'simple-enum',
        enum: SessionType,
        default: SessionType.TRAINING,
    })
    type: SessionType;

    @Column({
        type: 'simple-enum',
        enum: SessionStatus,
        default: SessionStatus.APPROVED,
    })
    status: SessionStatus;

    @Column({ nullable: true })
    applicantId: number;

    @Column()
    date: Date;

    @Column()
    durationMinutes: number;

    @Column()
    maxParticipants: number;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => User, (user) => user.coachingSessions, { nullable: true })
    coach: User;

    @Column('simple-array', { nullable: true })
    participantIds: string[];

    @Column('simple-array', { nullable: true })
    waitlistIds: string[];
}
