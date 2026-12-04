import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class CreatePostMetaOptoinsDto {
  @ApiProperty({
    name: 'key',
    title: 'key',
    type: 'string',
    description: 'define meta option',
  })
  @IsString()
  @IsNotEmpty()
  key: string;

  @ApiProperty({})
  @IsNotEmpty()
  value: any;
}
