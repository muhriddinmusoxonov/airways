import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Flight } from '../../flights/entities/flight.entity';

@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.reviews, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id', type: 'int', nullable: false })
  userId: number;

  @ManyToOne(() => Flight, (flight) => flight.reviews)
  @JoinColumn({ name: 'flight_id' })
  flight: Flight;

  @Column({ name: 'flight_id', type: 'int', nullable: false })
  flightId: number;

  @Column({ type: 'int', nullable: false })
  rating: number;

  @Column({ type: 'text', default: ' ' })
  comment: string;
}
