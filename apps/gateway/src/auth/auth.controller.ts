import { Controller, Post, Get, Body } from '@nestjs/common';
import { NetworkingService } from '../networking/networking.service';
import { CreateUserDto, LoginUserDto } from '@app/common/dto/user.dto';
import { MICROSERVICE_PATTERNS } from '@app/common/constants/microservice.constants';
import { Public } from '@app/common/decorators/current-user.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly networkingService: NetworkingService) {}

  @Post('register')
  @Public()
  async register(@Body() createUserDto: CreateUserDto) {
    return this.networkingService.sendToAuthService(
      MICROSERVICE_PATTERNS.USER_REGISTER, 
      createUserDto
    );
  }

  @Post('login')
  @Public()
  async login(@Body() loginUserDto: LoginUserDto) {
    return this.networkingService.sendToAuthService(
      MICROSERVICE_PATTERNS.USER_LOGIN, 
      loginUserDto
    );
  }

  @Get('users')
  async getAllUsers() {
    return this.networkingService.sendToAuthService(
      MICROSERVICE_PATTERNS.USER_GET_ALL, 
      {}
    );
  }
}
