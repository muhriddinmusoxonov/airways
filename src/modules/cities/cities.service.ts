import { Injectable } from '@nestjs/common';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { City } from './entities/city.entity';
import { ILike, Repository } from 'typeorm';

@Injectable()
export class CitiesService {
  constructor(
    @InjectRepository(City) private cityRepository: Repository<City>,
  ) {}
  async create(createCityDto: CreateCityDto): Promise<City> {
    const data = await this.cityRepository.save(createCityDto);

    return data;
  }

  async findAll(): Promise<City[]> {
    const data = await this.cityRepository.find();

    return data;
  }

  async findOne(id: number): Promise<City | null> {
    const data = await this.cityRepository.findOneBy({ id });

    return data;
  }

  async update(id: number, updateCityDto: UpdateCityDto): Promise<City> {
    const oldData = await this.findOne(id);

    const data = Object.assign(oldData, updateCityDto);

    await this.cityRepository.save(data);

    return data;
  }

  async remove(id: number): Promise<City> {
    const data = await this.findOne(id);

    await this.cityRepository.delete(id);

    return data;
  }

  async findOneByName(name: string): Promise<City | null> {
    const data = await this.cityRepository.findOneBy({ name });

    return data;
  }

  async searchByname(name: string): Promise<void | City[]> {
    return this.cityRepository.find({
      where: { name: ILike(`%${name}%`) },
    });
  }
}
