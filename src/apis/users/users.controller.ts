import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { UpdateUserInfoDto } from './dto/updateUserInfo.dto.js';
import type { CurrentUserType } from '../auth/jwt-auth.provider.js';
import { Types } from 'mongoose';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @Can.Anyone()
  @Get('me')
  async getMe(@CurrentUser() user: any) {
    const userData = await this.usersService.getProfileUser(user._id);
    return userData;
  }

  @Can.Anyone()
  @Patch('profile/:id')
  async updateProfile(
    @Param('id') _id: string,
    @Body() updateUserInfoDto: UpdateUserInfoDto,
  ) {
    const userData = await this.usersService.updateUserInfo(
      updateUserInfoDto,
      new Types.ObjectId(_id),
    );
    return userData;
  }
}
