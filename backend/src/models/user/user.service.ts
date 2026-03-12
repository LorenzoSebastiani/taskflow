import {ConflictException, HttpException, Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {User} from './entity/user.entity';
import {Repository} from 'typeorm';
import {CreateUserDto} from './dto/create-user.dto';
import {UpdateUserDto} from './dto/update-user.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private repository: Repository<User>
  ) {}

  // GET
  async findAll() {
    try {
      return await this.repository.find();
    } catch (error) {
      if (error instanceof HttpException) throw error;
      console.error('ERRORE NEL findAll >> UserService', error);
    }
  }

  // GET
  async findOne(id: number) {
    try {
      return this.repository.findOne({where: {id: id}});
    } catch (error) {
      if (error instanceof HttpException) throw error;
      console.error('ERRORE NEL findOne >> UserService', error);
    }
  }

  // POST
  async create(body: CreateUserDto) {
    try {
      const hashedPassword = await bcrypt.hash(body.password, 10);
      if ((await this.checkExsistingUserByEmail(body.email)) === true) {
        throw new ConflictException("Utente già esistente con l'email inserita!");
      } else if ((await this.checkExsistingUserByUsername(body.username)) === true) {
        throw new ConflictException("Utente già esistente con l'username inserito!");
      } else return this.repository.save({...body, password: hashedPassword});
    } catch (error) {
      if (error instanceof HttpException) throw error;
      console.error('ERRORE NEL create >> UserService', error);
    }
  }

  // PATCH
  async patch(id: number, body: UpdateUserDto) {
    try {
      if (body.email && (await this.checkExsistingUserByEmail(body.email)) === true) {
        throw new ConflictException("Utente già esistente con l'email inserita!");
      } else if (body.username && (await this.checkExsistingUserByUsername(body.username)) === true) {
        throw new ConflictException("Utente già esistente con l'username inserito!");
      } else if (body.password) {
        const hashedPassword = await bcrypt.hash(body.password, 10);
        return this.repository.update(id, {...body, password: hashedPassword});
      } else return this.repository.update(id, body);
    } catch (error) {
      if (error instanceof HttpException) throw error;
      console.error('ERRORE NEL patch >> UserService', error);
    }
  }

  // DELETE
  async delete(id: number) {
    try {
      return this.repository.delete(id);
    } catch (error) {
      if (error instanceof HttpException) throw error;
      console.error('ERRORE NEL delete >> UserService', error);
    }
  }

  // LOGIN
  async login(email: string, password: string) {
    const user = await this.repository.findOne({where: {email: email}});

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new NotFoundException('Utente non trovato');
    }

    return user;
  }

  // Helper
  checkExsistingUserByEmail = async (email: string): Promise<boolean> => {
    const res = await this.repository.findOne({where: {email: email}});
    if (res) {
      return true;
    }
    return false;
  };

  checkExsistingUserByUsername = async (username: string): Promise<boolean> => {
    const res = await this.repository.findOne({where: {username: username}});
    if (res) {
      return true;
    }
    return false;
  };
}
