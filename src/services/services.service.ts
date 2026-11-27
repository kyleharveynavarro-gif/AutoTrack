import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity.js';
import { CreateServiceDto } from './dto/create-service.dto.js';
import { UpdateServiceDto } from './dto/update-service.dto.js';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private serviceRepository: Repository<Service>,
  ) {}

  async findAll(page = 1, limit = 20) {
    const [items, total] = await this.serviceRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
    });
    return { items, page, limit, total };
  }

  async findOne(id: number): Promise<Service> {
    const service = await this.serviceRepository.findOne({ where: { serviceId: id } });
    if (!service) {
      throw new NotFoundException(`Service with ID ${id} not found.`);
    }
    return service;
  }

  async create(createServiceDto: CreateServiceDto): Promise<Service> {
    const existing = await this.serviceRepository.findOne({
      where: { serviceName: createServiceDto.serviceName },
    });
    if (existing) {
      throw new ConflictException('Service name already exists.');
    }
    const service = this.serviceRepository.create(createServiceDto);
    return this.serviceRepository.save(service);
  }

  async update(id: number, updateServiceDto: UpdateServiceDto): Promise<Service> {
    const service = await this.findOne(id);
    const dto = updateServiceDto as CreateServiceDto;
    if (dto.serviceName && dto.serviceName !== service.serviceName) {
      const existing = await this.serviceRepository.findOne({
        where: { serviceName: dto.serviceName },
      });
      if (existing) {
        throw new ConflictException('Service name already exists.');
      }
    }
    Object.assign(service, updateServiceDto);
    return this.serviceRepository.save(service);
  }

  async remove(id: number): Promise<void> {
    const service = await this.findOne(id);
    await this.serviceRepository.remove(service);
  }
}
