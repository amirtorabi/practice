import { IsJSON, IsNotEmpty, IsString } from 'class-validator';

export class CreateMetaOptionDto {
  @IsJSON()
  @IsNotEmpty()
  metaValue: string;
}
