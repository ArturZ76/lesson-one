import { Injectable } from '@nestjs/common';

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

    findAll(role?: 'DARKARTPROTECTION' | 'TRANSMUTATION' | 'HEADMASTER' | 'POTIONS') {
        if (role) {
            return this.users.filter(user => user.role === role);
        }
        return this.users;
    }

    findOne(id: number) {
        const user = this.users.find(user => user.id === id)
        return user;
    }

    create(user: { name: string, email: string, role: 'DARKARTPROTECTION' | 'TRANSMUTATION' | 'HEADMASTER' | 'POTIONS' }) {
        const usersByHighestId = [...this.users].sort((a, b) => b.id - a.id);
        const newUser = {
            id: usersByHighestId[0].id + 1,
            ...user
        }
        this.users.push(newUser);
        return newUser;
    }

    update(id: number, updatedUser: { name?: string, email?: string, role?: 'DARKARTPROTECTION' | 'TRANSMUTATION' | 'HEADMASTER' | 'POTIONS' }) {
        this.users = this.users.map(user => {
            if (user.id === id) {
                return { ...user, ...updatedUser }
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
