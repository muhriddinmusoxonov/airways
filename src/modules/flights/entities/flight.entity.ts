import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Plane } from '../../planes/entities/plane.entity';
import { Airport } from '../../airports/entities/airport.entity';
import { Booking } from '../../bookings/entities/booking.entity';
import { Review } from '../../reviews/entities/review.entity';

@Entity('flights')
export class Flight {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Plane, (plane) => plane.flights, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'plane_id' })
  plane: Plane;

  @Column({ name: 'plane_id', type: 'int', nullable: false })
  planeId: number;

  @ManyToOne(() => Airport, (airport) => airport.departures, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'from_airport_id' })
  from_airport_id: Airport;

  @Column({ name: 'from_airport_id', type: 'int', nullable: false })
  fromAirportId: number;

  @ManyToOne(() => Airport, (airport) => airport.arrivals, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'to_airports_id' })
  to_airport_id: Airport;

  @Column({ name: 'to_airports_id', type: 'int', nullable: false })
  toAirportId: number;

  @Column({ type: 'timestamp', nullable: false })
  departure_time: Date;

  @Column({ type: 'timestamp', nullable: false })
  arrival_time: Date;

  @Column({ type: 'bigint', nullable: false })
  price: number;

  @OneToMany(() => Booking, (booking) => booking.flight)
  bookings: Booking[];

  @OneToMany(() => Review, (review) => review.flight)
  reviews: Review[];
}
