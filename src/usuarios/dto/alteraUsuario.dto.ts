import { IsEmail, IsOptional, IsString } from "class-validator";
import { EmailUnico } from "../validator/emailUnico.validator.js";
import { SenhaForte } from "../validator/senhaForte.validator.js";
import { ApiPropertyOptional } from "@nestjs/swagger";

export class alteraUsuarioDTO {

        @IsEmail()
        @EmailUnico({ message: "Ja existe um usuario com esse email." })
        @IsString()
        @IsOptional()
        @ApiPropertyOptional({
                example: "rafael.silva@example.com",
                description: "Tipo: String/Email; Email do usuário usado para login e identificação do usuário."
        })
        EMAIL: string;

        @IsString()
        @IsOptional()
        @ApiPropertyOptional({
                example: "rafaelcolecionador",
                description: "Tipo: String; Nome de usuário único, usado para login e identificação do usuário."
        })
        USERNAME: string;

        @IsString()
        @SenhaForte({ message: "Senha Fraca" })
        @IsOptional()
        @ApiPropertyOptional({
                example: "$argon2id$v=19$MOCK_HASH_USER_001",
                description: "Tipo: String; Senha do usuário, já criptografada."
        })
        PASSWORDHASH: string;

        @IsString()
        @IsOptional()
        @ApiPropertyOptional({
                example: "Rafael Silva",
                description: "Tipo: String; Nome de exibição do usuário."
        })
        DISPLAY_NAME: string;

        @IsString()
        @IsOptional()
        @ApiPropertyOptional({
                example: "Colecionador de mangás e fã de shonen. Procuro completar minhas coleções.",
                description: "Tipo: String; Breve descrição sobre o usuário."
        })
        BIO: string;

        @IsString()
        @IsOptional()
        @ApiPropertyOptional({
                example: "https://i.pravatar.cc/150?img=12",
                description: "Tipo: String; URL da imagem de avatar do usuário."
        })
        AVATAR_URL: string;

        @IsString()
        @IsOptional()
        @ApiPropertyOptional({
                example: "São Paulo",
                description: "Tipo: String; Cidade do usuário."
        })
        CITY: string;

        @IsString()
        @IsOptional()
        @ApiPropertyOptional({
                example: "SP",
                description: "Tipo: String; Estado do usuário."
        })
        STATE: string;

        @IsString()
        @IsOptional()
        @ApiPropertyOptional({
                example: "(11) 91234-5678",
                description: "Tipo: String; Número de WhatsApp do usuário."
        })
        PHONE_NUMBER: string;

}