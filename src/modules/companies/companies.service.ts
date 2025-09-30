import { Injectable } from '@nestjs/common';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Company } from './entities/company.entity';
import { ILike, Repository } from 'typeorm';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectRepository(Company) private companyRepository: Repository<Company>,
  ) {}
  async create(createCompanyDto: CreateCompanyDto): Promise<Company> {
    const data = await this.companyRepository.save(createCompanyDto);
    return data;
  }

  async findAll(): Promise<Company[]> {
    return await this.companyRepository.find();
  }

  async findOne(id: number): Promise<Company | null> {
    return await this.companyRepository.findOneBy({ id });
  }

  async update(
    id: number,
    updateCompanyDto: UpdateCompanyDto,
  ): Promise<Company> {
    const dataOld = await this.findOne(id);

    const data = Object.assign(dataOld, updateCompanyDto);

    await this.companyRepository.save(data);

    return data;
  }

  async remove(id: number): Promise<Company> {
    const data = await this.findOne(id);
    await this.companyRepository.delete(id);
    return data;
  }

  async companyFindByName(name: string): Promise<Company | null> {
    const data = await this.companyRepository.findOneBy({ name });

    return data;
  }

  async searchByName(name: string): Promise<void | Company[]> {
    return this.companyRepository.find({
      where: { name: ILike(`%${name}%`) },
    });
  }
}
