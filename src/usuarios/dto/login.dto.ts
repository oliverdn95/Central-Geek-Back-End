import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString } from "class-validator";

export class LoginUsuarioDTO{
    @IsEmail({}, { message: "Email inválido" })
    @ApiProperty({
        example: "rafael.silva@example.com",
        description: "Tipo: String/Email; Email do usuário usado para login e identificação do usuário."
    })
    EMAIL: string;

    @IsString()
    @ApiProperty({
        example: "$argon2id$v=19$MOCK_HASH_USER_001",
        description: "Tipo: String; Senha usada para login, deve seguir padrão de segurança mínimo, evitando padrões."
    })
    PASSWORDHASH:string;
}