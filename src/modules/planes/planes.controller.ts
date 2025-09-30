import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
  Put,
} from '@nestjs/common';
import { PlanesService } from './planes.service';
import { CreatePlaneDto } from './dto/create-plane.dto';
import { UpdatePlaneDto } from './dto/update-plane.dto';
import { ResData } from 'src/lib/resData';
import { Plane } from './entities/plane.entity';
import { CompanyIsNotFound } from '../companies/exception/CompanyExceptionErrors';
import { CompaniesService } from '../companies/companies.service';
import { PlaneIsNotFound } from './exception/PlanesExceptionErrors';

@Controller('planes')
export class PlanesController {
  constructor(
    private readonly planesService: PlanesService,
    private readonly companyService: CompaniesService,
  ) {}

  @Post()
  async create(@Body() createPlaneDto: CreatePlaneDto) {
    const company = await this.companyService.findOne(createPlaneDto.companyId);
    if (company === null) throw new CompanyIsNotFound();

    const data = await this.planesService.create(createPlaneDto);

    return new ResData<Plane>(201, 'created', data);
  }

  @Get()
  async findAll() {
    const data = await this.planesService.findAll();

    return new ResData<Plane[]>(200, 'success', data);
  }

  @Get(':id')
  async findOne(@Param('id', new ParseIntPipe()) id: number) {
    const data = await this.planesService.findOne(id);
    if (data === null) throw new PlaneIsNotFound();

    return new ResData<Plane>(200, 'success', data);
  }

  @Put(':id')
  async update(
    @Param('id', new ParseIntPipe()) id: number,
    @Body() updatePlaneDto: UpdatePlaneDto,
  ) {
    const plane = await this.planesService.findOne(id);
    if (plane === null) throw new PlaneIsNotFound();

    if (updatePlaneDto.companyId) {
      const company = await this.companyService.findOne(
        updatePlaneDto.companyId,
      );
      if (company === null) throw new CompanyIsNotFound();
    }

    const data = await this.planesService.update(id, updatePlaneDto);

    return new ResData<Plane>(200, 'success', data);
  }

  @Delete(':id')
  async remove(@Param('id', new ParseIntPipe()) id: number) {
    const plane = await this.planesService.findOne(id);
    if (plane === null) throw new PlaneIsNotFound();

    const data = await this.planesService.remove(id);

    return new ResData<Plane>(200, 'success', data);
  }
}
