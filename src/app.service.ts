import { Injectable } from '@nestjs/common';
import { supabase } from './supabase.client';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  
  async getTodos() {
    const { data, error } = await supabase.from('todos').select('*');
    if (error) throw new Error(error.message);
    return data;
  }

  async addTodo(title: string) {
    const { data, error } = await supabase
      .from('todos')
      .insert([{ title }])
      .select();
    if (error) throw new Error(error.message);
    return data;
  }
}
