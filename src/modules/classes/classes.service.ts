import { Injectable } from '@nestjs/common';
import { CreateClassDto } from './dto/create-class.dto';
import { UpdateClassDto } from './dto/update-class.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ClassEntity } from './entities/class.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ClassesService {
  constructor(
    @InjectRepository(ClassEntity)
    private classRepository: Repository<ClassEntity>,
  ) {}
  async create(createClassDto: CreateClassDto): Promise<ClassEntity> {
    const data = await this.classRepository.save(createClassDto);

    return data;
  }

  async findAll(): Promise<ClassEntity[]> {
    const data = await this.classRepository.find();

    return data;
  }

  async findOne(id: number): Promise<ClassEntity | null> {
    const data = await this.classRepository.findOneBy({ id });

    return data;
  }

  async update(
    id: number,
    updateClassDto: UpdateClassDto,
  ): Promise<ClassEntity> {
    const oldData = await this.findOne(id);

    const data = Object.assign(oldData, updateClassDto);

    await this.classRepository.save(data);

    return data;
  }

  async remove(id: number): Promise<ClassEntity> {
    const data = await this.findOne(id);

    await this.classRepository.delete(id);

    return data;
  }

  async findByName(name: string): Promise<ClassEntity | null> {
    const data = await this.classRepository.findOneBy({ name });

    return data;
  }
}
