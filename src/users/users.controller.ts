import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    /*
    POST /users
    PATCH /users/:id
    DELETE /user/:id
    */
    @Get() //GET /users or /users?role=value //query param
    findAll(@Query('role') role?: 'DARKARTPROTECTION' | 'TRANSMUTATION' | 'HEADMASTER' | 'POTIONS') {
        return [];
    }

    // @Get('interns') //correct place
    // findAllInterns() {
    //     return [];
    // }

    @Get(':id') //GET /users/:id
    findOne(@Param('id') id: string) {
        return { id };
    }

    // @Get('interns') // GET /users/interns -- this willnot work it's after :id
    // findAllInterns() {
    //     return [];
    // }

    @Post() //POST /users
    crseate(@Body() user: {}) {
        return user;
    }

    @Patch(':id') //PATCH /users/:id
    updated(@Param('id') id: string, @Body() userUpdate: {}) {
        return { id, ...userUpdate };
    }

    @Delete(':id') //DELETE /users/id
    delete(@Param('id') id: string) {
        return { id }
    }
}
