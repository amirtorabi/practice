import { Body, Controller, Post } from '@nestjs/common';
import { CreateMetaOptionDto } from './dtos/create-meta-option.dto';
import { MetaOptionsService } from './providers/meta-options.service';

@Controller('meta-options')
export class MetaOptionsController {
  constructor(
    /** Inject MetaOption Service */
    private readonly metaOptionsService: MetaOptionsService,
  ) {}

  @Post()
  createMetaOption(@Body() createMetaOptionDto: CreateMetaOptionDto) {
    return this.metaOptionsService.create(createMetaOptionDto);
  }
}
