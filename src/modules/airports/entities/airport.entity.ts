import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { City } from '../../cities/entities/city.entity';
import { Flight } from '../../flights/entities/flight.entity';

@Entity('airports')
export class Airport {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => City, (city) => city.airports, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'city_id' })
  city: City;

  @Column({ name: 'city_id', type: 'int', nullable: false })
  cityId: number;

  @Column({ type: 'varchar', length: 129, nullable: false })
  name: string;

  @OneToMany(() => Flight, (flight) => flight.from_airport_id)
  departures: Flight[];

  @OneToMany(() => Flight, (flight) => flight.to_airport_id)
  arrivals: Flight[];
}
