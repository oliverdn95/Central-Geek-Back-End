import { Body, Controller, Delete, Get, Param, Post, Put, UploadedFile, UseInterceptors } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { MangaService } from "./manga.service.js";
import { criaMangaDTO } from "./dto/criaManga.dto.js";
import { alteraMangaDTO } from "./dto/alteraManga.dto.js";
import { FileInterceptor } from '@nestjs/platform-express';
import multerConfig from '../files/multer-config.js';

@ApiTags("manga")
@Controller('/mangas')
export class MangaController {

    constructor(private mangas: MangaService) {

    }
    
    @Post()
    @UseInterceptors(FileInterceptor('arquivo', multerConfig))
    async cadastroManga(@UploadedFile() coverFile: Express.Multer.File, @Body() dadosManga: criaMangaDTO) {
        let retorno = await this.mangas.inserir(dadosManga, coverFile);
        if (retorno) {
            return {
                message: "Cadastro efetuado com sucesso",
                manga: retorno
            }
        } else {
            return {
                message: "Cadastro não efetuado",
                manga: null
            };
        }

    }

    @Get()
    async retornarMangas() {
        return {
            message: "Consulta Efetuada",
            mangas:  await this.mangas.localizaTodos()
        }
    }
    @Get('/:id')
    async retornarMangaID(@Param('id') id: string) {
        const resposta = await this.mangas.localizaID(id);

        return resposta ? { message: "Manga encontrado", manga: resposta } : { message: "Manga não encontrado, tente novamente" };
    }

    @Get('/usuario/:id')
    async retornarMangasPorUsuario(@Param('id') id: string) {
        const mangas = await this.mangas.localizaPorUsuario(id);
        return {
            message: "Mangas encontrados",
            mangas: mangas
        };
    }

    @Put("/:id")
    @UseInterceptors(FileInterceptor('arquivo', multerConfig))
    async atualizaManga(@Param("id") id: string, @Body() novosDados: alteraMangaDTO, @UploadedFile() coverFile: Express.Multer.File) {
        const retorno = await this.mangas.alterar(id, novosDados, coverFile)

        if (retorno) {
            return {
                message: "manga atualizado",
                id: retorno
            }
        } else {
            return {
                message: "manga não atualizado",
                id: null
            }
        }
    }

    @Delete("/:id")
    async removeManga(@Param('id') id: string) {
        const mangaRemovido = await this.mangas.remover(id)
        return {
            manga: mangaRemovido,
            message: 'Manga removido.'
        }
    }
}