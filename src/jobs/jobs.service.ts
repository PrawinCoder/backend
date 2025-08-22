// src/jobs/jobs.service.ts
import { Injectable } from '@nestjs/common';
import { supabase } from '../supabase.client';
import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';

@Injectable()
export class JobsService {
  private table = 'jobs';

  async create(dto: CreateJobDto) {
    const { data, error } = await supabase
      .from(this.table)
      .insert([dto])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  async findAll(params: {
    page?: number;
    limit?: number;
    title?: string;
    location?: string;
    job_type?: string;
    salaryMin?: number;
    salaryMax?: number;
  }) {
    const page = params.page ?? 1;
    const limit = params.limit ?? 10;
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    let query = supabase
      .from(this.table)
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(from, to);

    if (params.title) query = query.ilike('title', `%${params.title}%`);
    if (params.location) query = query.ilike('location', `%${params.location}%`);
    if (params.job_type) query = query.eq('job_type', params.job_type);
    if (params.salaryMin != null) query = query.gte('salary_min', params.salaryMin);
    if (params.salaryMax != null) query = query.lte('salary_max', params.salaryMax);

    const { data, error, count } = await query;
    if (error) throw new Error(error.message);

    return {
      data,
      total: count,
      page,
      limit,
      totalPages: Math.ceil((count ?? 0) / limit),
    };
  }

  async update(id: string, dto: UpdateJobDto) {
    const { data, error } = await supabase
      .from(this.table)
      .update(dto)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  async remove(id: string) {
    const { error } = await supabase.from(this.table).delete().eq('id', id);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
}
