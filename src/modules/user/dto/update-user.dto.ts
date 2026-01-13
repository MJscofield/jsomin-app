// server/src/update-user.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

// 翻译：CreateUserDto 里的所有字段，在这里都变成“可选的”
// 并且自动继承了之前的验证规则（比如年龄必须>0）
export class UpdateUserDto extends PartialType(CreateUserDto) {}