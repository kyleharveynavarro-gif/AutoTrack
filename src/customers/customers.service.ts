import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './customer.entity.js';
import { CreateCustomerDto } from './dto/create-customer.dto.js';
import { UpdateCustomerDto } from './dto/update-customer.dto.js';

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer)
    private customerRepository: Repository<Customer>,
  ) {}

  async findAll(page = 1, limit = 20) {
    const [items, total] = await this.customerRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
    });
    return { items, page, limit, total };
  }

  async findOne(id: number): Promise<Customer> {
    const customer = await this.customerRepository.findOne({ where: { customerId: id } });
    if (!customer) {
      throw new NotFoundException(`Customer with ID ${id} not found.`);
    }
    return customer;
  }

  async create(createCustomerDto: CreateCustomerDto): Promise<Customer> {
    const existing = await this.customerRepository.findOne({ where: { email: createCustomerDto.email } });
    if (existing) {
      throw new ConflictException('Customer email already exists.');
    }
    const customer = this.customerRepository.create(createCustomerDto);
    return this.customerRepository.save(customer);
  }

  async update(id: number, updateCustomerDto: UpdateCustomerDto): Promise<Customer> {
    const customer = await this.findOne(id);
    const dto = updateCustomerDto as CreateCustomerDto;
    if (dto.email && dto.email !== customer.email) {
      const existing = await this.customerRepository.findOne({ where: { email: dto.email } });
      if (existing) {
        throw new ConflictException('Customer email already exists.');
      }
    }
    Object.assign(customer, updateCustomerDto);
    return this.customerRepository.save(customer);
  }

  async remove(id: number): Promise<void> {
    const customer = await this.findOne(id);
    await this.customerRepository.remove(customer);
  }

  async findVehiclesByCustomer(customerId: number) {
    const customer = await this.customerRepository.findOne({
      where: { customerId },
      relations: { vehicles: true },
    });
    if (!customer) {
      throw new NotFoundException(`Customer with ID ${customerId} not found.`);
    }
    return { items: customer.vehicles };
  }

  async findAppointmentsByCustomer(customerId: number) {
    const customer = await this.customerRepository.findOne({
      where: { customerId },
      relations: { appointments: { vehicle: true } },
    });
    if (!customer) {
      throw new NotFoundException(`Customer with ID ${customerId} not found.`);
    }
    return { items: customer.appointments };
  }
}
