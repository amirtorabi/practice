import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { MetaOption } from '../meta-option.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateMetaOptionDto } from '../dtos/create-meta-option.dto';

@Injectable()
export class MetaOptionsService {
  constructor(
    /** Inject MetaOption Repository */
    @InjectRepository(MetaOption)
    private metaOtpionRepository: Repository<MetaOption>,
  ) {}

  async create(createMetaOptionDto: CreateMetaOptionDto) {
    const metaOption = this.metaOtpionRepository.create(createMetaOptionDto);

    return await this.metaOtpionRepository.save(metaOption);
  }
}
