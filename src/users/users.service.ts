import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateuserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [
        {
            "id": 1,
            "name": "Hary Potter",
            "email": "hpotter@hogwards.co.uk",
            "role": "DARKARTPROTECTION"
        },
        {
            "id": 2,
            "name": "Ronald Weasley",
            "email": "rweasley@hogwards.co.uk",
            "role": "TRANSMUTATION"
        },
        {
            "id": 3,
            "name": "Hermiona Granger-Weasley",
            "email": "hweasley@hogwards.co.uk",
            "role": "HEADMASTER"
        },
        {
            "id": 4,
            "name": "Ginny Weasley-Potter",
            "email": "hweasley@hogwards.co.uk",
            "role": "POTIONS"
        },
    ]

    findAll(role?: 'DARKARTPROTECTION' | 'TRANSMUTATION' | 'HEADMASTER' | 'POTIONS' | 'HERBALISM') {
        if (role) {
            const rolesArray = this.users.filter(user => user.role === role);
            if (rolesArray.length === 0) throw new NotFoundException("User Role Not Found");
            return rolesArray;

        }
        return this.users;
    }

    findOne(id: number) {
        const user = this.users.find(user => user.id === id)

        if (!user) throw new NotFoundException("User not found")
        return user;
    }

    create(createUserDto: CreateUserDto) {
        const usersByHighestId = [...this.users].sort((a, b) => b.id - a.id);
        const newUser = {
            id: usersByHighestId[0].id + 1,
            ...createUserDto
        }
        this.users.push(newUser);
        return newUser;
    }

    update(id: number, updateUserDto: UpdateuserDto) {
        this.users = this.users.map(user => {
            if (user.id === id) {
                return { ...user, ...updateUserDto }
            }
            return user;
        })

        return this.findOne(id);
    }

    delete(id: number) {
        const removedUser = this.findOne(id);
        this.users = this.users.filter(user => user.id !== id);
        return removedUser;
    }
}
