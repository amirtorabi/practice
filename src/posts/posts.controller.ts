import { Body, Controller, Patch, Post } from '@nestjs/common';
import { CreatePostDto } from './dtos/create-post.dto';
import { PatchPostDto } from './dtos/patch-post.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('posts')
export class PostsController {
  @Post()
  createPost(@Body() body: CreatePostDto) {
    console.log(body);
  }

  @ApiOperation({
    summary: 'update a post',
  })
  @ApiResponse({ status: 200, description: 'get 200 if update was success' })
  @Patch()
  updatePost(@Body() pathPostDto: PatchPostDto) {
    console.log(pathPostDto);
  }
}
