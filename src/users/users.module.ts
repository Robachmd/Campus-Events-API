import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { USERS_REPOSITORY } from './users.repository.js';
import { InMemoryUsersRepository } from './in-memory-users.repository.js';

@Module({
  providers: [
    UsersService,
    {
      provide: USERS_REPOSITORY,
      useClass: InMemoryUsersRepository,
    },
  ],
  exports: [UsersService],
})
export class UsersModule {}