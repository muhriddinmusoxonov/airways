import { Injectable } from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { ILike, Repository } from 'typeorm';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review) private reviewRepository: Repository<Review>,
  ) {}
  async create(createReviewDto: CreateReviewDto): Promise<Review> {
    const data = await this.reviewRepository.save(createReviewDto);

    return data;
  }

  async findAll(): Promise<Review[]> {
    const data = await this.reviewRepository.find();

    return data;
  }

  async findOne(id: number): Promise<Review | null> {
    const data = await this.reviewRepository.findOneBy({ id });

    return data;
  }

  async update(id: number, updateReviewDto: UpdateReviewDto): Promise<Review> {
    const oldData = await this.findOne(id);

    const data = Object.assign(oldData, updateReviewDto);

    await this.reviewRepository.save(data);

    return data;
  }

  async remove(id: number): Promise<Review> {
    const data = await this.findOne(id);

    await this.reviewRepository.delete(id);

    return data;
  }

  async searchByComment(comment: string) {
    return this.reviewRepository.find({
      where: { comment: ILike(`%${comment}%`) },
    });
  }
}
