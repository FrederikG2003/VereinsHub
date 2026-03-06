import { ApiProperty } from '@nestjs/swagger';
import { JobType } from './create-job.dto';
import { JobStatus } from '../jobs.service';

export class JobStatusDto {
    @ApiProperty()
    id: string;

    @ApiProperty({ enum: JobType })
    type: JobType;

    @ApiProperty({ enum: JobStatus })
    status: JobStatus;

    @ApiProperty({ description: 'Progress from 0 to 100' })
    progress: number;

    @ApiProperty({ required: false })
    result?: any;

    @ApiProperty({ required: false, type: [String] })
    errors?: string[];

    @ApiProperty()
    createdAt: Date;

    @ApiProperty({ required: false })
    completedAt?: Date;
}
