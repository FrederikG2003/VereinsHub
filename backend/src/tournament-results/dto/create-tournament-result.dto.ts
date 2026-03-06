import { IsString, IsDateString, IsEnum, IsOptional, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { EventResult } from '../entities/tournament-result.entity';

export class CreateTournamentResultDto {
    @ApiProperty({ example: 'Stadtmeisterschaft 2026' })
    @IsString()
    eventName: string;

    @ApiProperty({ example: '2026-06-15T09:00:00Z' })
    @IsDateString()
    date: string;

    @ApiProperty({ enum: EventResult, default: EventResult.NONE })
    @IsEnum(EventResult)
    result: EventResult;

    @ApiProperty({ example: 'Spannender Finalkampf', required: false })
    @IsString()
    @IsOptional()
    notes?: string;

    @ApiProperty({ example: 1, description: 'ID des Mitglieds' })
    @IsInt()
    memberId: number;
}
