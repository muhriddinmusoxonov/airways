import { Injectable } from '@nestjs/common';
import { CreatePlaneDto } from './dto/create-plane.dto';
import { UpdatePlaneDto } from './dto/update-plane.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Plane } from './entities/plane.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PlanesService {
  constructor(
    @InjectRepository(Plane) private planeRepository: Repository<Plane>,
  ) {}
  async create(createPlaneDto: CreatePlaneDto): Promise<Plane> {
    const data = await this.planeRepository.save(createPlaneDto);

    return data;
  }

  async findAll(): Promise<Plane[]> {
    const data = await this.planeRepository.find();

    return data;
  }

  async findOne(id: number): Promise<Plane | null> {
    const data = await this.planeRepository.findOneBy({ id });

    return data;
  }

  async update(id: number, updatePlaneDto: UpdatePlaneDto): Promise<Plane> {
    const oldData = await this.findOne(id);

    const data = Object.assign(oldData, updatePlaneDto);

    await this.planeRepository.save(data);

    return data;
  }

  async remove(id: number): Promise<Plane> {
    const data = await this.findOne(id);

    await this.planeRepository.delete(id);

    return data;
  }
}
