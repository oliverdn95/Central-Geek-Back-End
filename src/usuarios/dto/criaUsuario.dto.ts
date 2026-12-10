import { IsEmail, IsOptional, IsString } from "class-validator";
import { EmailUnico } from "../validator/emailUnico.validator.js";
import { SenhaForte } from "../validator/senhaForte.validator.js";
import { ApiProperty } from "@nestjs/swagger";

export class criaUsuarioDTO{
    
        @IsEmail()
        @EmailUnico({ message: "Ja existe um usuario com esse email." })
        @IsString()
        @ApiProperty({
        example: "rafael.silva@example.com",
        description: "Tipo: String/Email; Email do usuário usado para login e identificação do usuário."
        })
        EMAIL: string;
    
        @IsString()
        @ApiProperty({
            example: "rafaelcolecionador",
            description: "Tipo: String; Nome de usuário único, usado para login e identificação do usuário."
        })
        USERNAME: string;
    
        @IsString()
        @SenhaForte({ message: "Senha Fraca" })
        @ApiProperty({
            example: "$argon2id$v=19$MOCK_HASH_USER_001",
            description: "Tipo: String; Senha do usuário, já criptografada."
        })
        PASSWORDHASH: string;
    
    
        @IsString()
        @ApiProperty({
            example: "Rafael Silva",
            description: "Tipo: String; Nome de exibição do usuário."
        })
        DISPLAY_NAME: string;
    
        @IsString()
        @ApiProperty({
            example: "Colecionador de mangás e fã de shonen. Procuro completar minhas coleções.",
            description: "Tipo: String; Breve descrição sobre o usuário."
        })
        BIO: string;
    
        @IsOptional()
        @IsString()
        @ApiProperty({
            example: "https://i.pravatar.cc/150?img=12",
            description: "Tipo: String; URL da imagem de avatar do usuário. Será substituída pelo arquivo enviado.",
        })
        AVATAR_URL: string;
    
        @IsString()
        @ApiProperty({
            example: "São Paulo",
            description: "Tipo: String; Cidade do usuário."
        })
        CITY: string;
    
        @IsString()
        @ApiProperty({
            example: "SP",
            description: "Tipo: String; Estado do usuário."
        })
        STATE: string;

        @IsString()
        @ApiProperty({
            example: "(11) 91234-5678",
            description: "Tipo: String; Número de WhatsApp do usuário."
        })
        PHONE_NUMBER: string;

}