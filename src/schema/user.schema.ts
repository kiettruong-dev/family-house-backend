import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { UserStatus, type UserStatusType } from '../common/enums/user.enum.js';
import mongoose, { Types } from 'mongoose';

@Schema({ timestamps: true })
export class UserSchema {
  @Prop({ type: String, required: true, unique: true })
  userId: string;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, required: true, unique: true })
  email: string;

  @Prop({ type: String, required: true, select: false })
  passwordHash: string;

  @Prop({ type: String, default: '' })
  phone: string;

  @Prop({ type: String, default: '' })
  avatarUrl: string;

  @Prop({ type: String, enum: UserStatus, default: UserStatus.ACTIVE })
  status: UserStatusType;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FamilySchema',
    required: true,
  })
  lastedFamilyActive: Types.ObjectId;

  @Prop({ type: String, default: '' })
  dateOfBirth: string;

  @Prop({ type: String, default: '' })
  monthOfBirth: string;

  @Prop({ type: String, default: '' })
  yearOfBirth: string;
}

export const User = SchemaFactory.createForClass(UserSchema);
