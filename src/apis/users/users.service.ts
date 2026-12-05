import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { UserSchema } from '../../schema/user.schema.js';
import { Model, Types } from 'mongoose';
import { UpdateUserInfoDto } from './dto/updateUserInfo.dto.js';
import { defineBirthday } from '../../utils/helper.util.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(UserSchema.name) private readonly userModel: Model<UserSchema>,
  ) {}

  async findUserByEmail(email: string) {
    try {
      const user = await this.userModel
        .findOne({ email })
        .select('+passwordHash')
        .exec();
      return user;
    } catch (error) {
      throw new Error(`Failed to find user by email: ${error}`);
    }
  }

  async findUserById(_id: string) {
    try {
      const user = await this.userModel.findById(_id).exec();
      return user;
    } catch (error) {
      throw new Error(`Failed to find user by ID: ${error}`);
    }
  }

  async getMe(_id: string) {
    try {
      const user = await this.userModel.findById(_id).exec();
      return user;
    } catch (error) {
      throw new Error(`Failed to get user by ID: ${error}`);
    }
  }

  async getProfileUser(_id: string) {
    try {
      const user = await this.userModel.findById(_id).exec();
      return user;
    } catch (error) {
      throw new Error(`Failed to get user by ID: ${error}`);
    }
  }

  async createUser(user: any) {
    try {
      const createdUser = await this.userModel.create(user);
      return createdUser;
    } catch (error) {
      throw new Error(`Failed to create user: ${error}`);
    }
  }

  async updateUserInfo(
    updateUserInfoDto: UpdateUserInfoDto,
    _id: Types.ObjectId,
  ) {
    try {
      const userExist = await this.userModel.findById(_id).exec();
      if (!userExist) {
        throw new NotFoundException('User Not Found');
      }
      if (
        updateUserInfoDto.email &&
        updateUserInfoDto.email !== userExist.email
      ) {
        const emailExists = await this.userModel
          .findOne({ email: updateUserInfoDto.email })
          .exec();
        if (emailExists) {
          throw new ConflictException('Email already exists');
        }
      }
      const { birthDay, ...rest } = updateUserInfoDto;
      if (birthDay && new Date(birthDay) > new Date()) {
        throw new BadRequestException('Birth date cannot be in the future');
      }
      const dataUpdate = {
        ...rest,
        ...(birthDay ? defineBirthday(birthDay) : {}),
      };

      const user = await this.userModel
        .findByIdAndUpdate(_id, dataUpdate, { returnDocument: 'after' })
        .exec();
      return user;
    } catch (error: any) {
      if (error?.code === 11000) {
        throw new ConflictException('Email already exists');
      }
      console.error('Error updating user info:', error);
      throw error;
    }
  }
}
