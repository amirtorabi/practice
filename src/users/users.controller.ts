import {
  Body,
  Controller,
  forwardRef,
  Get,
  Inject,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { AuthService } from '../auth/providers/auth.service';
import { AuthModule } from '../auth/auth.module';
import { UsersService } from './providers/users.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { ApiBody, ApiParam } from '@nestjs/swagger';
import { FindUsersDto } from './dtos/fidn-user.dto';

@Controller('users')
export class UsersController {
  constructor(
    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,

    private readonly userService: UsersService,
  ) {}

  @Post('signup')
  // @ApiBody({ description: 'crate user dto' })
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
  }
}
