import { Module } from '@nestjs/common';
import { UserController } from './modules/user/app.controller';
import { UserService } from './modules/user/user.service';
import { DrizzleModule } from './drizzle/drizzle.module'; // 👈 引入

@Module({
  imports: [DrizzleModule], // 👈 注册模块 (把 TypeORM 删掉)
  controllers: [UserController],
  providers: [UserService],
})
export class AppModule {}