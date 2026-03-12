import {Body, Controller, Delete, Get, HttpCode, Param, Patch, Post} from '@nestjs/common';
import {UserService} from './user.service';
import {CreateUserDto} from './dto/create-user.dto';
import {UpdateUserDto} from './dto/update-user.dto';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @HttpCode(200)
  @Get('user')
  async findAll() {
    return await this.userService.findAll();
  }

  @HttpCode(200)
  @Get('/user/:id')
  async findOne(@Param('id') id: number) {
    return await this.userService.findOne(id);
  }

  @HttpCode(200)
  @Post('/user/sign-up')
  async create(@Body() body: CreateUserDto) {
    return await this.userService.create(body);
  }

  @HttpCode(200)
  @Post('/user/login')
  async login(@Body() body: {email: string; password: string}) {
    return this.userService.login(body.email, body.password);
  }

  @HttpCode(200)
  @Patch('/user/:id')
  async patch(@Param('id') id: number, @Body() body: UpdateUserDto) {
    return this.userService.patch(id, body);
  }

  @HttpCode(200)
  @Delete('/user/:id')
  async delete(@Param('id') id: number) {
    return this.userService.delete(id);
  }
}
