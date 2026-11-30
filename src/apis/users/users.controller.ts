import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @Can.Anyone()
  @Get('me')
  async getMe(@CurrentUser() user: any) {
    const userData = await this.usersService.getProfileUser(user._id);
    return userData;
  }
}
