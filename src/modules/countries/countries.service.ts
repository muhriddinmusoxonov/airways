import { Injectable } from '@nestjs/common';
import { CreateCountryDto } from './dto/create-country.dto';
import { UpdateCountryDto } from './dto/update-country.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Country } from './entities/country.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CountriesService {
  constructor(
    @InjectRepository(Country) private countryRepository: Repository<Country>,
  ) {}
  async create(createCountryDto: CreateCountryDto): Promise<Country> {
    const data = await this.countryRepository.save(createCountryDto);

    return data;
  }

  async findAll(): Promise<Country[]> {
    return await this.countryRepository.find();
  }

  async findOne(id: number): Promise<Country | null> {
    const data = await this.countryRepository.findOneBy({ id });

    return data;
  }

  async update(
    id: number,
    updateCountryDto: UpdateCountryDto,
  ): Promise<Country> {
    const oldData = await this.findOne(id);

    const data = Object.assign(oldData, updateCountryDto);

    await this.countryRepository.save(data);

    return data;
  }

  async remove(id: number): Promise<Country> {
    const data = await this.findOne(id);

    await this.countryRepository.delete(id);

    return data;
  }

  async findByName(name: string): Promise<Country | null> {
    const data = await this.countryRepository.findOneBy({ name });

    return data;
  }
}
