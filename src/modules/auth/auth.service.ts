import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { User } from '../user/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}
  async hashPassword(password: string): Promise<string> {
    const passwordHash = await bcrypt.hash(password, 10);

    return passwordHash;
  }

  async generateToken(user: User): Promise<string> {
    const payload = { sub: user.id, username: user.name, role: user.role };

    const token = await this.jwtService.signAsync(payload);

    return token;
  }

  async checkPassword(
    password: string,
    hashPassword: string,
  ): Promise<boolean> {
    const answer = await bcrypt.compare(password, hashPassword);

    return answer;
  }
}
