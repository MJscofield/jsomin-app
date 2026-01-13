import { Controller, Get,Post,Body,Delete,Param,Patch } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getAll(){
    return this.userService.getUsers();
  }
  @Post()
  addUser(@Body() user:CreateUserDto){
    return this.userService.addUser(user);
  }
  @Delete(':id')
  deleteUser(@Param('id') id: string){
    return this.userService.deleteUser(+id);
  }
  @Patch(':id')
  updateUser(@Param('id') id: string, @Body() user:UpdateUserDto){
    return this.userService.updateUser(+id, user);
  }
}
