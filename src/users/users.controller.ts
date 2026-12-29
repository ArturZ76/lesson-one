import { Body, Controller, Delete, Get, Param, Patch, Post, Query, ParseIntPipe, ValidationPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateuserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {

    constructor(private readonly usersService: UsersService) { };
    /*
    POST /users
    PATCH /users/:id
    DELETE /user/:id
    */
    @Get() //GET /users or /users?role=value //query param
    findAll(@Query('role') role?: 'DARKARTPROTECTION' | 'TRANSMUTATION' | 'HEADMASTER' | 'POTIONS' | 'HERBALISM') {
        return this.usersService.findAll(role);
    }

    // @Get('interns') //correct place
    // findAllInterns() {
    //     return [];
    // }

    @Get(':id') //GET /users/:id
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.findOne(id);
    }

    // @Get('interns') // GET /users/interns -- this willnot work it's after :id
    // findAllInterns() {
    //     return [];
    // }

    @Post() //POST /users
    create(@Body(ValidationPipe) createUserDto: CreateUserDto) {
        return this.usersService.create(createUserDto);
    }

    @Patch(':id') //PATCH /users/:id
    updated(@Param('id', ParseIntPipe) id: number, @Body(ValidationPipe) updateUserDto: UpdateuserDto) {
        return this.usersService.update(id, updateUserDto);
    }

    @Delete(':id') //DELETE /users/id
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.delete(id);
    }
}
