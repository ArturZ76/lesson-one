import { IsEmail, IsEnum, IsNotEmpty, IsString } from "class-validator";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsEnum(['DARKARTPROTECTION', 'TRANSMUTATION', 'HEADMASTER', 'POTIONS', 'HERBALISM'], {
        message: "Valid role required"
    })
    role: 'DARKARTPROTECTION' | 'TRANSMUTATION' | 'HEADMASTER' | 'POTIONS' | 'HERBALISM';
}
