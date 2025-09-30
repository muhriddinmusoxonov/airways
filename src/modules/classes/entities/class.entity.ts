import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Seat } from '../../seats/entities/seat.entity';

@Entity('classes')
export class ClassEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 15, unique: true, nullable: false })
  name: string; // VIP, ECONOM, BUSINESS

  @OneToMany(() => Seat, (seat) => seat.classEntity)
  seats: Seat[];
}
