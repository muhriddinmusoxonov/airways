import { Injectable } from '@nestjs/common';
import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { News } from './entities/news.entity';
import { ILike, Repository } from 'typeorm';

@Injectable()
export class NewsService {
  constructor(
    @InjectRepository(News) private newsRepository: Repository<News>,
  ) {}
  async create(createNewsDto: CreateNewsDto): Promise<News> {
    const data = await this.newsRepository.save(createNewsDto);

    return data;
  }

  async findAll(): Promise<News[]> {
    return await this.newsRepository.find();
  }

  async findOne(id: number): Promise<News | null> {
    const data = await this.newsRepository.findOneBy({ id });

    return data;
  }

  async update(id: number, updateNewsDto: UpdateNewsDto): Promise<News> {
    const oldData = await this.findOne(id);

    const data = Object.assign(oldData, updateNewsDto);

    await this.newsRepository.save(data);

    return data;
  }

  async remove(id: number) {
    const data = await this.findOne(id);

    await this.newsRepository.delete(id);

    return data;
  }

  async searchByTitle(title: string) {
    return this.newsRepository.find({
      where: { title: ILike(`%${title}%`) },
    });
  }
}
