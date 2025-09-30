import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
  Put,
  Query,
} from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { ResData } from 'src/lib/resData';
import { Company } from './entities/company.entity';
import {
  CompanyIsExist,
  CompanyIsNotFound,
} from './exception/CompanyExceptionErrors';

@Controller('companies')
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @Post()
  async create(@Body() createCompanyDto: CreateCompanyDto) {
    const company = await this.companiesService.companyFindByName(
      createCompanyDto.name,
    );

    if (company !== null) throw new CompanyIsExist();

    const data = await this.companiesService.create(createCompanyDto);
    return new ResData<Company>(201, 'created', data);
  }

  @Get()
  async findAll() {
    const data = await this.companiesService.findAll();

    return new ResData<Company[]>(200, 'success', data);
  }

  @Get(':id')
  async findOne(@Param('id', new ParseIntPipe()) id: number) {
    const data = await this.companiesService.findOne(id);
    if (data === null) throw new CompanyIsNotFound();
    return new ResData<Company>(200, 'success', data);
  }

  @Put(':id')
  async update(
    @Param('id', new ParseIntPipe()) id: number,
    @Body() updateCompanyDto: UpdateCompanyDto,
  ) {
    const company = await this.companiesService.findOne(id);
    if (company === null) throw new CompanyIsNotFound();

    if (updateCompanyDto.name) {
      const companyName = await this.companiesService.companyFindByName(
        updateCompanyDto.name,
      );

      if (companyName !== null && companyName.id !== id)
        throw new CompanyIsExist();
    }

    const data = await this.companiesService.update(id, updateCompanyDto);

    return new ResData<Company>(200, 'success', data);
  }

  @Delete(':id')
  async remove(@Param('id', new ParseIntPipe()) id: number) {
    const company = await this.companiesService.findOne(id);
    if (company === null) throw new CompanyIsNotFound();

    const data = await this.companiesService.remove(id);

    return new ResData<Company>(200, 'success', data);
  }

  @Get('search')
  async search(@Query('name') name: string) {
    const result = await this.companiesService.searchByName(name);
    return new ResData(200, 'success', result);
  }
}
