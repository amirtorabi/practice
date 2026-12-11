import { Injectable } from '@nestjs/common';
import { CreatePostDto } from '../dtos/create-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from '../post.entity';
import { Repository } from 'typeorm';
import { MetaOption } from '../../meta-options/meta-option.entity';

@Injectable()
export class PostsService {
  constructor(
    /**
     * Inject  Post Repository
     */
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,

    /** Inject metaOptionsRepository */
    @InjectRepository(MetaOption)
    private metaOptionsRepository: Repository<MetaOption>,
  ) {}

  async findAll(userId: string) {
    return await this.postsRepository.findOneBy({ id: parseInt(userId) });
  }

  async create(createPostDto: CreatePostDto) {
    const { tags, metaOptions, ...postData } = createPostDto;

    // Create the metaOptions first if they exist
    const metaOption = metaOptions
      ? await this.metaOptionsRepository.save(
          this.metaOptionsRepository.create(metaOptions),
        )
      : undefined;

    const post = this.postsRepository.create({
      ...postData,
      metaOptions: metaOption,
      tags: tags?.map((name) => ({ name })),
    });

    return await this.postsRepository.save(post);
  }
}
