// server/src/create-user.dto.ts
import { IsString, IsNotEmpty, IsInt, Min, Max } from 'class-validator';
export class CreateUserDto {
  // 1. 必须是字符串 + 不能为空
  @IsString({ message: '名字必须是字符串' })
  @IsNotEmpty({ message: '名字不能为空' })
  name: string;
  // 2. 必须是整数 + 最小值为 1
  @IsInt({ message: '年龄必须是整数' })
  @Min(1, { message: '年龄不能小于 1 岁' })
  @Max(100, { message: '年龄不能大于 100 岁' })
  age: number;
}