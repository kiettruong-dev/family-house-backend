import {
  IsDateString,
  IsEmail,
  IsOptional,
  IsString,
  Length,
  Matches,
} from 'class-validator';

export class UpdateUserInfoDto {
  @IsOptional()
  @IsString()
  @Length(1, 50, { message: 'Name must be at least 1 characters long' })
  name?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Please enter a valid email, e.g., john.doe@example.com' })
  email?: string;

  @IsOptional()
  @Matches(/^(84|0[3|5|7|8|9])+([0-9]{8})\b/, {
    message:
      'Phone number must be a valid Vietnamese mobile number (e.g., 0912345678 or +84912345678)',
  })
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  @IsDateString(
    {},
    {
      message:
        'birthDay must be a valid ISO 8601 date string (e.g., YYYY-MM-DD)',
    },
  )
  birthDay?: string;
}
