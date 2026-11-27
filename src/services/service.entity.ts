import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('services')
export class Service {
  @PrimaryGeneratedColumn({ name: 'service_id' })
  serviceId: number;

  @Column({ name: 'service_name', unique: true, length: 100 })
  serviceName: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'service_cost', type: 'decimal', precision: 10, scale: 2 })
  serviceCost: number;
}
