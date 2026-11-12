import { Controller, forwardRef, Inject } from '@nestjs/common';
import { UsersService } from '../users/providers/users.service';

@Controller('auth')
export class AuthController {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly userService: UsersService,
  ) {}
}
