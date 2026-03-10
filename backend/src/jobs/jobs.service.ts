import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateJobDto, JobType } from './dto/create-job.dto';
import { v4 as uuidv4 } from 'uuid';

export enum JobStatus {
  PENDING = 'pending',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export interface Job {
  id: string;
  type: JobType;
  status: JobStatus;
  progress: number;
  result?: any;
  errors?: string[];
  createdAt: Date;
  completedAt?: Date;
}

@Injectable()
export class JobsService {
  private jobs = new Map<string, Job>();

  create(createJobDto: CreateJobDto) {
    const id = uuidv4();
    const job: Job = {
      id,
      type: createJobDto.type,
      status: JobStatus.PENDING,
      progress: 0,
      createdAt: new Date(),
    };
    this.jobs.set(id, job);

    this.processJob(id, createJobDto);

    return { jobId: id, status: JobStatus.PENDING };
  }

  private async processJob(id: string, payload: CreateJobDto) {
    const job = this.jobs.get(id);
    if (!job) return;

    job.status = JobStatus.RUNNING;

    try {
      if (job.type === JobType.MEMBER_STATS_REPORT) {
        for (let i = 1; i <= 5; i++) {
          await new Promise((resolve) => setTimeout(resolve, 2000));
          job.progress = i * 20;
        }
        job.result = {
          totalMembers: 120,
          activeMembers: 105,
          topSports: ['Leichtathletik', 'Turnen', 'Schwimmen'],
          averageAge: 28
        };
      } else if (job.type === JobType.BULK_IMPORT_MEMBERS) {
        const members = payload.members || [];
        const total = members.length;
        if (total === 0) {
          throw new Error('No members provided for import.');
        }

        for (let i = 0; i < total; i++) {
          await new Promise((resolve) => setTimeout(resolve, 500));
          job.progress = Math.floor(((i + 1) / total) * 100);
        }

        job.result = {
          processedRows: total,
          imported: total,
          errors: 0
        };
      }

      job.status = JobStatus.COMPLETED;
      job.completedAt = new Date();
    } catch (e: any) {
      job.errors = [e.message];
      job.status = JobStatus.FAILED;
      job.completedAt = new Date();
    }
  }

  findAll() {
    return Array.from(this.jobs.values());
  }

  findOne(id: string) {
    return this.jobs.get(id) || null;
  }
}
