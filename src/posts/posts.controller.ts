import { Body, Controller, Post } from '@nestjs/common';

@Controller('posts')
export class PostsController {
  @Post()
  createPost(@Body() body: any) {}
}
