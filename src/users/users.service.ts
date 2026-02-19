import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async create(data: Partial<UserEntity>) {
    const user = this.userRepository.create(data);
    return this.userRepository.save(user);
  }

  async findEmail(email: string) {
    return this.userRepository.findOne({
      where: { email },
    });
  }
  async findById(id: number) {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) return null;

    const { password, ...safeUser } = user;
    return safeUser;
  }
  async saveData(user: UserEntity) {
    return this.userRepository.save(user);
  }
  async findByToken(token: string) {
    return this.userRepository.findOne({
      where: { passwordResetToken: token },
    });
  }
}
