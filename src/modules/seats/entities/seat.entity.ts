import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Plane } from '../../planes/entities/plane.entity';
import { ClassEntity } from '../../classes/entities/class.entity';
import { Booking } from '../../bookings/entities/booking.entity';

@Entity('seats')
export class Seat {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Plane, (plane) => plane.seats, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'plane_id' })
  plane: Plane;

  @Column({ name: 'plane_id', type: 'int', nullable: false })
  planeId: number;

  @Column({ type: 'varchar', nullable: false, length: 32 })
  seat_number: string;

  @ManyToOne(() => ClassEntity, (classEntity) => classEntity.seats, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'class_id' })
  classEntity: ClassEntity;

  @Column({ name: 'class_id', type: 'int', nullable: false })
  classId: number;

  @Column({ default: true, type: 'boolean' })
  is_available: boolean;

  @OneToMany(() => Booking, (booking) => booking.seat)
  bookings: Booking[];
}
