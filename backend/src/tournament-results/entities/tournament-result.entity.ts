import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum EventResult {
    FIRST = 'First',
    SECOND = 'Second',
    THIRD = 'Third',
    PARTICIPATION = 'Participation',
    NONE = 'None',
}

@Entity()
export class TournamentResult {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    eventName: string;

    @Column()
    date: Date;

    @Column({
        type: 'simple-enum',
        enum: EventResult,
        default: EventResult.NONE,
    })
    result: EventResult;

    @Column({ nullable: true })
    notes: string;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => User, (user) => user.tournamentResults, { onDelete: 'CASCADE' })
    member: User;
}
