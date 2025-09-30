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
import { ClassesService } from './classes.service';
import { CreateClassDto } from './dto/create-class.dto';
import { UpdateClassDto } from './dto/update-class.dto';
import {
  ClassIsAlreadyExist,
  ClassIsNotFound,
} from './exception/ClassExceptionErrors';
import { ResData } from 'src/lib/resData';
import { ClassEntity } from './entities/class.entity';

@Controller('classes')
export class ClassesController {
  constructor(private readonly classesService: ClassesService) {}

  @Post()
  async create(@Body() createClassDto: CreateClassDto) {
    const checkClass = await this.classesService.findByName(
      createClassDto.name,
    );
    if (checkClass !== null) throw new ClassIsAlreadyExist();

    const data = await this.classesService.create(createClassDto);

    return new ResData<ClassEntity>(201, 'created', data);
  }

  @Get()
  async findAll() {
    const data = await this.classesService.findAll();

    return new ResData<ClassEntity[]>(200, 'success', data);
  }

  @Get(':id')
  async findOne(@Param('id', new ParseIntPipe()) id: number) {
    const data = await this.classesService.findOne(id);
    if (data === null) throw new ClassIsNotFound();

    return new ResData<ClassEntity>(200, 'success', data);
  }

  @Put(':id')
  async update(
    @Param('id', new ParseIntPipe()) id: number,
    @Body() updateClassDto: UpdateClassDto,
  ) {
    const classes = await this.classesService.findOne(id);
    if (classes === null) throw new ClassIsNotFound();

    const checkClass = await this.classesService.findByName(
      updateClassDto.name,
    );
    if (checkClass !== null && checkClass.id !== id)
      throw new ClassIsAlreadyExist();

    const data = await this.classesService.update(id, updateClassDto);

    return new ResData<ClassEntity>(200, 'success', data);
  }

  @Delete(':id')
  async remove(@Param('id', new ParseIntPipe()) id: number) {
    const classes = await this.classesService.findOne(id);
    if (classes === null) throw new ClassIsNotFound();

    const data = await this.classesService.remove(id);

    return new ResData<ClassEntity>(200, 'success', data);
  }
}
