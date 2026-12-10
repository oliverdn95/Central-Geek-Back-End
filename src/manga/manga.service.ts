import { Inject, Injectable } from "@nestjs/common";
import { MANGAS } from "./manga.entity.js";
import { v4 as uuid } from "uuid";
import { alteraMangaDTO } from "./dto/alteraManga.dto.js";
import { Repository } from "typeorm";
import { USERS } from "../usuarios/usuario.entity.js";
import { UsuarioService } from "../usuarios/usuario.service.js";
import { criaMangaDTO } from "./dto/criaManga.dto.js";
import { FilesService } from '../files/files.service.js';

@Injectable()
export class MangaService{
    constructor(
        @Inject('MANGAS_REPOSITORY')
        private mangasRepository: Repository<MANGAS>,
        @Inject('USERS_REPOSITORY')
        private usersRepository: Repository<USERS>,
        private readonly usuarioService: UsuarioService,
        private readonly filesService: FilesService
    ){}

    async inserir(dadosManga:criaMangaDTO, coverFile?: Express.Multer.File): Promise<string>{
        const manga = new MANGAS();
        manga.ID = uuid();
        manga.TITLE = dadosManga.TITLE;
        manga.VOLUME_NUMBER = dadosManga.VOLUME_NUMBER;
        manga.ISBN = dadosManga.ISBN;
        manga.AUTHOR = dadosManga.AUTHOR;
        manga.PUBLISHER = dadosManga.PUBLISHER;
        manga.GENRE = dadosManga.GENRE;
        manga.SYNOPSIS = dadosManga.SYNOPSIS;
        manga.COVER_IMAGE_URL = coverFile
            ? (await this.filesService.salvarDados(coverFile)).url
            : dadosManga.COVER_IMAGE_URL || '';
        manga.USE_CONDITION = dadosManga.USE_CONDITION;
        if (dadosManga.OWNER_ID) {
            manga.OWNER = await this.usuarioService.localizaID(dadosManga.OWNER_ID);
        }
        manga.NOTES = dadosManga.NOTES;
        await this.mangasRepository.save(manga);

        return manga.ID;
    }

    async localizaTodos(): Promise<MANGAS[]> {
        return this.mangasRepository.find();
    }

    async localizaPorUsuario(usuarioId: string): Promise<MANGAS[]> {
        const usuario = await this.usuarioService.localizaID(usuarioId);
        return this.mangasRepository.find({
            where: { OWNER: usuario },
        });
    }

    async localizaID(id: string): Promise<MANGAS> {
        const manga = await this.mangasRepository.findOne({
            where: { ID: id },
        });
        if (!manga) {
            throw new Error('Manga não encontrado');
        }
        return manga;
    }
    
    async alterar(id:string, dadosAtualizacao: alteraMangaDTO, coverFile?: Express.Multer.File){
        const possivelManga = await this.localizaID(id);

        if (coverFile) {
            possivelManga.COVER_IMAGE_URL = (await this.filesService.salvarDados(coverFile)).url;
        }

        for (const [chave, valor] of Object.entries(dadosAtualizacao)) {
            if (chave === 'ID' || chave === 'COVER_IMAGE_URL' || valor === undefined) continue;
            if (chave === 'OWNER_ID') {
                possivelManga.OWNER = await this.usuarioService.localizaID(String(valor));
                continue;
            }
            (possivelManga as any)[chave] = valor;
        }

        return this.mangasRepository.save(possivelManga)
        .then(()=> {
            return {
                data: possivelManga.ID,
                message: "Manga alterado com sucesso"
            };
        })
        .catch((error)=>{
            throw new Error('Erro ao alterar manga:', error.message);
        });
    }

    async remover(id: string): Promise<any> {
        const manga =  await this.localizaID(id);

        return this.mangasRepository.remove(manga)
        .then(()=> {
            return {
                data: manga.ID,
                message: "Manga Excluido com sucesso"
            };
        })
        .catch((error)=>{
            throw new Error('Erro ao excluir manga:',error.message);
        });
    }

}