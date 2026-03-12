import {HttpException, Injectable} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Task} from './entity/task.entity';
import {Repository} from 'typeorm';
import {CreateTaskDto} from './dto/create-task.dto';
import {UpdateTaskDto} from './dto/update-task.dto';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private repository: Repository<Task>
  ) {}

  // GET
  async findAll(username: string) {
    try {
      return await this.repository.find({where: {user: {username: username}}});
    } catch (error) {
      if (error instanceof HttpException) throw error;
      console.error('ERRORE NEL findAll >> TaskService', error);
    }
  }

  // GET
  async findOne(id: number) {
    try {
      return await this.repository.findOne({where: {id: id}});
    } catch (error) {
      if (error instanceof HttpException) throw error;
      console.error('ERRORE NEL findOne >> TaskService', error);
    }
  }

  // POST
  async create(body: CreateTaskDto) {
    try {
      //! IMPLEMENTARE L'ASSOCIAZIONE COL USER
      return await this.repository.save(body);
    } catch (error) {
      if (error instanceof HttpException) throw error;
      console.error('ERRORE NEL create >> TaskService', error);
    }
  }

  // PATCH
  async patch(id: number, body: UpdateTaskDto) {
    try {
      return await this.repository.update(id, body);
    } catch (error) {
      if (error instanceof HttpException) throw error;
      console.error('ERRORE NEL patch >> TaskService', error);
    }
  }

  // DELETE
  async delete(id: number) {
    try {
      return await this.repository.delete(id);
    } catch (error) {
      if (error instanceof HttpException) throw error;
      console.error('ERRORE NEL delete >> TaskService', error);
    }
  }
}
