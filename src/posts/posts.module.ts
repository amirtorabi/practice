import { Module } from '@nestjs/common';
import { PostsController } from './posts.controller';
import { PostsService } from './providers/posts.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Post } from './post.entity';
import { MetaOptionsModule } from '../meta-options/meta-options.module';
import { MetaOption } from '../meta-options/meta-option.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Post, MetaOption]), MetaOptionsModule],
  controllers: [PostsController],
  providers: [PostsService],
})
export class PostsModule {}
