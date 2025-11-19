import { Injectable, BadRequestException } from '@nestjs/common';
import { CreatePropertyDto } from './dto/create-property.dto';

@Injectable()
export class PropertiesService {
    private propiedades: any[] = [];


  findAll() {
    return this.propiedades;
  }

  create(dto: CreatePropertyDto) {
    if (dto.status === "sold") {
      throw new BadRequestException("No puedes crear una propiedad que ya ha sido vendida.");
    }

    const newProperty = {
      id: this.propiedades.length + 1,
      createdAt: new Date(),
      status: dto.status ?? "available",
      ...dto,
    };

    this.propiedades.push(newProperty);
    return newProperty;
  }
}
