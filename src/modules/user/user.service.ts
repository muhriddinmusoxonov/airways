import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}
  async create(createUserDto: CreateUserDto) {
    const data = await this.userRepository.save(createUserDto);

    return data;
  }

  async findAll(): Promise<User[]> {
    const data = await this.userRepository.find();

    return data;
  }

  async findOne(id: number): Promise<User | null> {
    const data = await this.userRepository.findOneBy({ id });

    return data;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const oldData: User = await this.findOne(id);

    const data = Object.assign(oldData, updateUserDto);

    await this.userRepository.save(data);

    return data;
  }

  async remove(id: number): Promise<User> {
    const data = await this.findOne(id);
    await this.userRepository.delete(id);
    return data;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.userRepository.findOneBy({ email });

    return user;
  }
}
