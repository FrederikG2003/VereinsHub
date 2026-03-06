import { IsString, IsEnum, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateUserDto } from '../../users/dto/create-user.dto';
import { ApiProperty } from '@nestjs/swagger';

export enum JobType {
    MEMBER_STATS_REPORT = 'MEMBER_STATS_REPORT',
    BULK_IMPORT_MEMBERS = 'BULK_IMPORT_MEMBERS',
}

export class CreateJobDto {
    @ApiProperty({ enum: JobType, example: JobType.MEMBER_STATS_REPORT })
    @IsEnum(JobType)
    type: JobType;

    @ApiProperty({ type: [CreateUserDto], required: false, description: 'Required for BULK_IMPORT_MEMBERS' })
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateUserDto)
    @IsOptional()
    members?: CreateUserDto[];
}
