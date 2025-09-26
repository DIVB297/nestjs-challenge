export class CreateUserDto {
  email: string;
  username: string;
  password: string;
}

export class LoginUserDto {
  email: string;
  password: string;
}

export class UserResponseDto {
  _id: string;
  email: string;
  username: string;
  createdAt: Date;
  updatedAt: Date;
}

export class LoginResponseDto {
  access_token: string;
  user: UserResponseDto;
}
