import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsInt, IsNotEmpty } from 'class-validator';
import { CreatePostDto } from './create-post.dto';

export class PatchPostDto extends PartialType(CreatePostDto) {
  @ApiProperty({
    name: 'id',
    example: 1,
    description: 'id of post to update...',
    required: true,
  })
  @IsInt()
  @IsNotEmpty()
  id: number;
}
