import {Body, Controller, Delete, Get, HttpCode, Param, Patch, Post} from '@nestjs/common';
import {TaskService} from './task.service';
import {CreateTaskDto} from './dto/create-task.dto';
import {UpdateTaskDto} from './dto/update-task.dto';

@Controller('task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @HttpCode(200)
  @Get('/:username')
  async findAll(@Param('username') username: string) {
    return await this.taskService.findAll(username);
  }
  @HttpCode(200)
  @Get('/:id')
  async findOne(@Param('id') id: number) {
    return await this.taskService.findOne(id);
  }
  @HttpCode(200)
  @Post('/')
  async create(@Body() body: CreateTaskDto) {
    return await this.taskService.create(body);
  }
  @HttpCode(200)
  @Patch('/:id')
  async patch(@Param('id') id: number, @Body() body: UpdateTaskDto) {
    return await this.taskService.patch(id, body);
  }
  @HttpCode(200)
  @Delete('/:id')
  async delete(@Param('id') id: number) {
    return await this.taskService.delete(id);
  }
}
