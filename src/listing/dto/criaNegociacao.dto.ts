import { IsNumber, IsString } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { VerificaTiposNegociacoes } from "../validator/tiposNegociacoes.validator.js";
import { VerificaEstadoNegociacao } from "../validator/estadoNegociacao.validator.js";

export class criaNegociacaoDTO {



    @IsString()
    @ApiProperty({
        example: "manga-001",
        description: "Tipo: String; ID do manga."
    })
    MANGA_ID: string;
    
    @IsString()
    @VerificaTiposNegociacoes({ message: "Tipo de negociação inválido" })
    @ApiProperty({
        example: "TROCA",
        description: "Tipo: String; Tipo de negociação (TROCA, EMPRESTIMO, DOACAO, DESAPEGO)."
    })
    TYPE: string;

    @IsString()
    @VerificaEstadoNegociacao({ message: "Estado de negociação inválido" })
    @ApiProperty({
        example: "ATIVO",
        description: "Tipo: String; Estado da negociação (RASCUNHO ATIVO NEGOCIANDO CONCLUIDO CANCELADO EXPIRADO)."
    })
    CURRENT_STATUS: string;

    @IsString()
    @ApiProperty({
        example: "Estou interessado em trocar meu manga por outro.",
        description: "Tipo: String; Descrição da negociação."
    })
    DESCRIPTION: string;

    @IsNumber()
    @ApiPropertyOptional({
        example: 100.00,
        description: "Tipo: Number; Preço da negociação."
    })
    PRICE?: number | null;
    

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
}