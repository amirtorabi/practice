import { Injectable } from '@nestjs/common';
import { CreatePostDto } from '../dtos/create-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from '../post.entity';
import { Repository } from 'typeorm';
import { MetaOption } from '../../meta-options/meta-option.entity';

@Injectable()
export class PostsService {
  constructor(
    /**Inject  Post Repository */
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
    /** Inject metaOptionsRepository */
    private readonly metaOptionsRepository: Repository<MetaOption>,
  ) {}

  async findAll(userId: string) {
    return await this.postsRepository.findOneBy({ id: parseInt(userId) });
  }

  async create(createPostDto: CreatePostDto) {
    // Create the metaOptions first if they exist
    let metaOption = createPostDto.metaOptions
      ? this.metaOptionsRepository.create(createPostDto.metaOptions)
      : null;

    if (metaOption) {
      await this.metaOptionsRepository.save(metaOption);
    }

    //FIXME WE HAVE PROBLEM HERE...
    // let post = this.postsRepository.create({ ...createPostDto });
  }
}
