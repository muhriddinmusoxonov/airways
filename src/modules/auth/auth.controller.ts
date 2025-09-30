import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { UserService } from '../user/user.service';
import { User } from '../user/entities/user.entity';
import {
  UserIsAlreadyExist,
  UserIsNotFound,
} from '../user/exceptions/ExceptionErrors';
import { ResData } from 'src/lib/resData';
import { LogintDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    const userEmail: User | undefined = await this.userService.findByEmail(
      registerDto.email,
    );

    if (userEmail !== null) throw new UserIsAlreadyExist();

    const password = await this.authService.hashPassword(registerDto.password);
    registerDto.password = password;

    const data = await this.userService.create(registerDto);

    const token = await this.authService.generateToken(data);

    return new ResData<User>(200, 'success', data, { token });
  }

  @Post('login')
  async login(@Body() loginDto: LogintDto) {
    const userEmail: User | undefined = await this.userService.findByEmail(
      loginDto.email,
    );

    if (userEmail === null) throw new UserIsNotFound();

    const checkPassword = await this.authService.checkPassword(
      loginDto.password,
      userEmail.password,
    );

    if (checkPassword === false) throw new UnauthorizedException();

    const token = await this.authService.generateToken(userEmail);

    return new ResData<User>(200, 'success', userEmail, { token });
  }
}
