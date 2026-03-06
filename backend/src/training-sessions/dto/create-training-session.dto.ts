import { IsString, IsDateString, IsInt, IsOptional, Min, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { SessionType } from '../entities/training-session.entity';

export class CreateTrainingSessionDto {
    @ApiProperty({ example: 'wöchentliches Fussballtraining' })
    @IsString()
    title: string;

    @ApiProperty({ enum: SessionType, default: SessionType.TRAINING })
    @IsEnum(SessionType)
    @IsOptional()
    type?: SessionType;

    @ApiProperty({ example: 'Vorbereitung auf das nächste Spiel', required: false })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({ example: '2026-06-15T10:00:00Z' })
    @IsDateString()
    date: Date;

    @ApiProperty({ example: 90 })
    @IsInt()
    @Min(1)
    durationMinutes: number;

    @ApiProperty({ example: 20 })
    @IsInt()
    @Min(1)
    maxParticipants: number;

    @ApiProperty({ example: 1, required: false })
    @IsInt()
    @IsOptional()
    coachId?: number;
}
