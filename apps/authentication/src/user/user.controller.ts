import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { UserService } from './user.service';
import { CreateUserDto, LoginUserDto } from '@app/common/dto/user.dto';
import { MICROSERVICE_PATTERNS } from '@app/common/constants/microservice.constants';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @MessagePattern(MICROSERVICE_PATTERNS.USER_REGISTER)
  async register(createUserDto: CreateUserDto) {
    return this.userService.register(createUserDto);
  }

  @MessagePattern(MICROSERVICE_PATTERNS.USER_LOGIN)
  async login(loginUserDto: LoginUserDto) {
    return this.userService.login(loginUserDto);
  }

  @MessagePattern(MICROSERVICE_PATTERNS.USER_GET_ALL)
  async getAllUsers() {
    return this.userService.getAllUsers();
  }

  @MessagePattern(MICROSERVICE_PATTERNS.USER_VALIDATE)
  async validateUser(payload: any) {
    return this.userService.validateUser(payload);
  }
}
