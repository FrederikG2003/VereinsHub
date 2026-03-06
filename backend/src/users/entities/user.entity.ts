import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, OneToMany } from 'typeorm';
import { TrainingSession } from '../../training-sessions/entities/training-session.entity';
import { TournamentResult } from '../../tournament-results/entities/tournament-result.entity';

export enum UserRole {
    ADMIN = 'admin',
    TRAINER = 'trainer',
    MITGLIED = 'mitglied',
}

export enum MembershipStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    SUSPENDED = 'suspended',
}

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    email: string;

    @Column({ default: 'password123' })
    password: string;

    @Column({ nullable: true })
    age: number;

    @Column({ nullable: true })
    contactInfo: string;

    @Column({ nullable: true })
    sport: string;

    @Column({
        type: 'simple-enum',
        enum: UserRole,
        default: UserRole.MITGLIED,
    })
    role: UserRole;

    @Column({
        type: 'simple-enum',
        enum: MembershipStatus,
        default: MembershipStatus.ACTIVE,
    })
    membershipStatus: MembershipStatus;

    @CreateDateColumn()
    createdAt: Date;

    @OneToMany(() => TrainingSession, (session) => session.coach)
    coachingSessions: TrainingSession[];

    @OneToMany(() => TournamentResult, (result) => result.member)
    tournamentResults: TournamentResult[];
}
