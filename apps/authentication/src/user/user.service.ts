import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UserRepository } from './user.repository';
import { CreateUserDto, LoginUserDto, UserResponseDto, LoginResponseDto } from '@app/common/dto/user.dto';
import { User } from '@app/common/interfaces/user.interface';
import { UserDocument } from './schemas/user.schema';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
  ) {}

  async register(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    // Check if user already exists
    const existingUserByEmail = await this.userRepository.existsByEmail(createUserDto.email);
    if (existingUserByEmail) {
      throw new ConflictException('User with this email already exists');
    }

    const existingUserByUsername = await this.userRepository.existsByUsername(createUserDto.username);
    if (existingUserByUsername) {
      throw new ConflictException('User with this username already exists');
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(createUserDto.password, saltRounds);

    // Create user
    const userData = {
      ...createUserDto,
      password: hashedPassword,
    };

    const user = await this.userRepository.create(userData);
    
    // Return user without password
    const userObj = user.toObject();
    const { password, ...userResponse } = userObj;
    return userResponse as UserResponseDto;
  }

  async login(loginUserDto: LoginUserDto): Promise<LoginResponseDto> {
    // Find user by email
    const user = await this.userRepository.findByEmail(loginUserDto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(loginUserDto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Generate JWT token
    const payload = {
      sub: (user._id as any).toString(),
      email: user.email,
      username: user.username,
    };

    const access_token = this.jwtService.sign(payload);

    // Return response without password
    const { password, ...userResponse } = user.toObject();
    
    return {
      access_token,
      user: userResponse as UserResponseDto,
    };
  }

  async getAllUsers(): Promise<UserResponseDto[]> {
    const users = await this.userRepository.findAll();
    return users.map(user => {
      const userObj = user.toObject();
      const { password, ...userResponse } = userObj;
      return userResponse as UserResponseDto;
    });
  }

  async validateUser(payload: any): Promise<User | null> {
    return this.userRepository.findById(payload.sub);
  }
}
