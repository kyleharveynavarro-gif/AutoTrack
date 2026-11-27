import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import type { Customer } from '../customers/customer.entity.js';
import type { Vehicle } from '../vehicles/vehicle.entity.js';

@Entity('appointments')
export class Appointment {
  @PrimaryGeneratedColumn({ name: 'appointment_id' })
  appointmentId: number;

  @Column({ name: 'customer_id' })
  customerId: number;

  @ManyToOne('Customer', (customer: Customer) => customer.appointments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @Column({ name: 'vehicle_id' })
  vehicleId: number;

  @ManyToOne('Vehicle', (vehicle: Vehicle) => vehicle.appointments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'vehicle_id' })
  vehicle: Vehicle;

  @Column({ name: 'appointment_date', type: 'date' })
  appointmentDate: string;

  @Column({ name: 'appointment_time', type: 'time' })
  appointmentTime: string;

  @Column({ length: 20, default: 'Pending' })
  status: string;
}
