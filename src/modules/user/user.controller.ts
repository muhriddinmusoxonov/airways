import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
  Put,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ResData } from 'src/lib/resData';
import { User } from './entities/user.entity';
import {
  UserIsAlreadyExist,
  UserIsNotFound,
} from './exceptions/ExceptionErrors';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/Guards/roles.guard';
import { Roles } from 'src/middleware/roles.decorator';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async create(@Body() createUserDto: CreateUserDto) {
    const userEmail: User | undefined = await this.userService.findByEmail(
      createUserDto.email,
    );

    if (userEmail !== null) throw new UserIsAlreadyExist();

    const data = await this.userService.create(createUserDto);
    return new ResData<User>(201, 'created', data);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async findAll() {
    const users = await this.userService.findAll();
    return new ResData<User[]>(200, 'success', users);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async findOne(@Param('id', new ParseIntPipe()) id: number) {
    const user = await this.userService.findOne(id);

    if (user === null) throw new UserIsNotFound();

    return new ResData<User>(200, 'success', user);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async update(
    @Param('id', new ParseIntPipe()) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    const user = await this.userService.findOne(id);
    if (user === null) throw new UserIsNotFound();

    if (updateUserDto.email) {
      const userE = await this.userService.findByEmail(updateUserDto.email);
      if (userE !== null && userE.id !== id) throw new UserIsAlreadyExist();
    }

    const data = await this.userService.update(id, updateUserDto);
    return new ResData<User>(200, 'success', data);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async remove(@Param('id', new ParseIntPipe()) id: number) {
    const user = await this.userService.findOne(id);
    if (user === null) throw new UserIsNotFound();

    await this.userService.remove(id);

    return new ResData<User>(200, 'success', user);
  }
}
