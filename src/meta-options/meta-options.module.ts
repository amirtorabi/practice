import { Module } from '@nestjs/common';
import { MetaOptionsService } from './providers/meta-options.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MetaOption } from './meta-option.entity';
import { MetaOptionsController } from './meta-options.controller';

@Module({
  imports: [TypeOrmModule.forFeature([MetaOption])],
  exports: [MetaOptionsService],
  controllers: [MetaOptionsController],
  providers: [MetaOptionsService],
})
export class MetaOptionsModule {}
