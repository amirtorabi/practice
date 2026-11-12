import { Body, Controller, forwardRef, Inject, Post } from '@nestjs/common';
import { AuthService } from '../auth/providers/auth.service';
import { AuthModule } from '../auth/auth.module';
import { UsersService } from './providers/users.service';
import { CreateUserDto } from './dtos/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(
    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,

    private readonly userService: UsersService,
  ) {}

  @Post('signup')
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
  }

  // TODO: make later
}
