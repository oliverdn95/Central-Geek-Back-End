import { IsNumber, IsOptional, IsString } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { VerificaCondicao } from "../validator/mangaCondition.validator.js";

export class criaMangaDTO {

    @IsString()
    @ApiProperty({
        example: "One Piece",
        description: "Tipo: String; Título do manga."
    })
    TITLE: string;

    @IsNumber()
    @ApiProperty({
        example: 42,
        description: "Tipo: Number; Número do volume do manga."
    })
    VOLUME_NUMBER: number;

    @IsString()
    @ApiProperty({
        example: "9788573519870",
        description: "Tipo: String; ISBN do manga."
    })
    ISBN: string;

    @IsString()
    @ApiProperty({
        example: "Eiichiro Oda",
        description: "Tipo: String; Autor do manga."
    })
    AUTHOR: string;

    @IsString()
    @ApiProperty({
        example: "Panini",
        description: "Tipo: String; Editora do manga."
    })
    PUBLISHER: string;
    
    @IsString()
    @ApiProperty({
        example: "Ação, Aventura, Fantasia",
        description: "Tipo: String; Gênero do manga."
    })
    GENRE: string;

    @IsString()
    @ApiProperty({
        example: "A história segue Monkey D. Luffy e sua tripulação de piratas em busca do tesouro One Piece.",
        description: "Tipo: String; Sinopse do manga."
    })
    SYNOPSIS: string;

    @IsString()
    @IsOptional()
    @ApiProperty({
        example: "https://example.com/onepiece.jpg",
        description: "Tipo: String; URL da imagem de capa do manga. Será substituída pelo arquivo enviado.",
    })
    COVER_IMAGE_URL: string;

    @IsString()
    @VerificaCondicao({ message: "Condição inválida" })
    @ApiProperty({
        example: "NOVO",
        description: "Tipo: String; Condição do manga (Novo, Usado, etc.)."
    })
    USE_CONDITION: string;

    @IsString()
    @ApiProperty({
        example: "user-uuid-1234",
        description: "Tipo: String; ID do usuário proprietário do manga."
    })
    OWNER_ID: string;

    @IsString()
    @ApiPropertyOptional({
        example: "Edição especial com capa dura.",
        description: "Tipo: String; Notas adicionais sobre o manga (opcional)."
    })
    NOTES?: string;
}