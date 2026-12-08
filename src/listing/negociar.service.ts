import { Inject, Injectable } from "@nestjs/common";
import { LISTINGS } from "./negociar.entity.js";
import { v4 as uuid } from "uuid";
import { alteraNegociacaoDTO } from "./dto/alteraNegociacao.dto.js";
import { MangaService } from "../manga/manga.service.js";
import { MANGAS } from "../manga/manga.entity.js";
import { Repository } from "typeorm";
import { criaNegociacaoDTO } from "./dto/criaNegociacao.dto.js";
import { USERS } from "../usuarios/usuario.entity.js";
import { UsuarioService } from "../usuarios/usuario.service.js";

@Injectable()
export class NegociacaoService {
    constructor(
        @Inject('LISTINGS_REPOSITORY')
        private listingsRepository: Repository<LISTINGS>,
        @Inject('MANGAS_REPOSITORY')
        private mangasRepository: Repository<MANGAS>,
        private readonly mangaService: MangaService,
        // @Inject('USERS_REPOSITORY')
        // private usersRepository: Repository<USERS>,
        // private readonly usuarioService: UsuarioService
    ) { }

    async inserir(dadosNegociacao: criaNegociacaoDTO): Promise<string> {
        const negociacao = new LISTINGS();
        negociacao.ID = uuid();
        if (dadosNegociacao.MANGA_ID) {
            const manga = await this.mangaService.localizaID(dadosNegociacao.MANGA_ID);
            negociacao.MANGA = manga;
        }
        negociacao.TYPE = dadosNegociacao.TYPE;
        negociacao.CURRENT_STATUS = dadosNegociacao.CURRENT_STATUS;
        negociacao.DESCRIPTION = dadosNegociacao.DESCRIPTION;
        negociacao.PRICE = dadosNegociacao.PRICE;
        negociacao.CITY = dadosNegociacao.CITY;
        negociacao.STATE = dadosNegociacao.STATE;
        await this.listingsRepository.save(negociacao);

        return negociacao.ID;
    }

    async localizaTodos(): Promise<LISTINGS[]> {
        return this.listingsRepository.find();
    }
    
    async localizaID(id: string): Promise<LISTINGS> {
        const negociacao = await this.listingsRepository.findOne({
            where: { ID: id },
            relations: {
                MANGA: true,
        },
        });
        if (!negociacao) {
            throw new Error('Negociacao não encontrada');
        }
        return negociacao;
    }

    async alterar(id:string, dadosAtualizacao: alteraNegociacaoDTO){
            let possivelNegociacao = await this.localizaID(id);
            Object.entries(dadosAtualizacao).forEach(
                async ([chave, valor]) => {
                    if(chave === 'ID' || valor === undefined)  return;
                    else if (valor === undefined) return;
                    (possivelNegociacao as any)[chave] = valor;
                }
            );
             return this.listingsRepository.save(possivelNegociacao)
            .then(()=> {
                return {
                    data: possivelNegociacao.ID,
                    message: "Negociacao alterada com sucesso"
                };
            })
            .catch((error)=>{
                throw new Error('Erro ao alterar negociacao:',error.message);
            });
        }


        async remover(id: string): Promise<any> {
        const negociacao =  await this.localizaID(id);

        return this.listingsRepository.remove(negociacao)
        .then(()=> {
            return {
                data: negociacao.ID,
                message: "Negociacao Excluida com sucesso"
            };
        })
        .catch((error)=>{
            throw new Error('Erro ao excluir negociacao:',error.message);
        });
    }

}