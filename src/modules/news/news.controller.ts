import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
  Put,
  UseGuards,
  Query,
} from '@nestjs/common';
import { NewsService } from './news.service';
import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
import { ResData } from 'src/lib/resData';
import { News } from './entities/news.entity';
import { NewsIsNotFound } from './exception/NewsExceptionErrors';
import { Roles } from 'src/middleware/roles.decorator';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { RolesGuard } from 'src/Guards/roles.guard';
import { AuthGuard } from '@nestjs/passport';

@Controller('news')
export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async create(@Body() createNewsDto: CreateNewsDto) {
    const data = await this.newsService.create(createNewsDto);

    return new ResData<News>(201, 'created', data);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  async findAll() {
    const data = await this.newsService.findAll();

    return new ResData<News[]>(200, 'success', data);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  async findOne(@Param('id', new ParseIntPipe()) id: number) {
    const data = await this.newsService.findOne(id);
    if (data === null) throw new NewsIsNotFound();

    return new ResData<News>(200, 'success', data);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async update(
    @Param('id', new ParseIntPipe()) id: number,
    @Body() updateNewsDto: UpdateNewsDto,
  ) {
    const news = await this.newsService.findOne(id);
    if (news === null) throw new NewsIsNotFound();

    const data = await this.newsService.update(id, updateNewsDto);
    return new ResData<News>(200, 'success', data);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async remove(@Param('id', new ParseIntPipe()) id: number) {
    const news = await this.newsService.findOne(id);
    if (news === null) throw new NewsIsNotFound();

    const data = await this.newsService.remove(id);

    return new ResData<News>(200, 'success', data);
  }

  @Get('search')
  async search(@Query('title') title: string) {
    const result = await this.newsService.searchByTitle(title);
    return new ResData(200, 'success', result);
  }
}
