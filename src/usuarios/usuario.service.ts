import { Inject, Injectable } from "@nestjs/common";
import { USERS } from "./usuario.entity.js";
import { v4 as uuid } from "uuid";
import { alteraUsuarioDTO } from "./dto/alteraUsuario.dto.js";
import { criaUsuarioDTO } from "./dto/criaUsuario.dto.js";
import { Repository } from "typeorm";
import { FilesService } from '../files/files.service.js';

@Injectable()
export class UsuarioService{

    constructor(
        @Inject('USERS_REPOSITORY') 
        private usersRepository: Repository<USERS>,
        private readonly filesService: FilesService
    ){}


    async inserir(dadosUsuario:criaUsuarioDTO, avatarFile?: Express.Multer.File): Promise<any>{
        let usuario = new USERS();
        usuario.ID = uuid();
        usuario.EMAIL = dadosUsuario.EMAIL;
        usuario.USERNAME = dadosUsuario.USERNAME;
        await usuario.trocaSenha(dadosUsuario.PASSWORDHASH);
        usuario.DISPLAY_NAME = dadosUsuario.DISPLAY_NAME;
        usuario.BIO = dadosUsuario.BIO;
        usuario.AVATAR_URL = avatarFile
            ? (await this.filesService.salvarDados(avatarFile)).url
            : dadosUsuario.AVATAR_URL || '';
        usuario.CITY = dadosUsuario.CITY;
        usuario.STATE = dadosUsuario.STATE;
        usuario.PHONE_NUMBER = dadosUsuario.PHONE_NUMBER;


        return await this.usersRepository.save(usuario)
        .then((result)=> {
            return {
                data: result.ID,
                message: "Usuário criado com sucesso"
            };
        })
        .catch((error)=>{
            throw new Error('Erro ao inserir usuário:',error.message);
        });
    }

    async localizaID(id: string): Promise<USERS> {
        const usuario = await this.usersRepository.findOne({
            where: { ID: id },
            relations: ['MANGAS'],
        });
        if (!usuario) {
            throw new Error('Usuário não encontrado');
        }
        return usuario;
    }

    async localizaNome(username: string): Promise<USERS> {
        const usuario = await this.usersRepository.findOne({
            where: { USERNAME: username },
        });
        if (!usuario) {
            throw new Error('Usuário não encontrado');
        }
        return usuario
    }

    async validaEmail(email:string){
        const possivelUsuario = await this.usersRepository.findOne({
            where: { EMAIL: email },
        })
        return (possivelUsuario !== null);
    }

    async alterar(id: string, dados: alteraUsuarioDTO, avatarFile?: Express.Multer.File):Promise<any>{
        
        const usuario = await this.localizaID(id);

        if (avatarFile) {
            usuario.AVATAR_URL = (await this.filesService.salvarDados(avatarFile)).url;
        }

        for (const [chave, valor] of Object.entries(dados)) {
            if (chave === 'ID' || chave === 'AVATAR_URL' || valor === undefined) continue;
            if (chave === 'PASSWORDHASH') {
                await usuario.trocaSenha(String(valor));
                continue;
            }
            if (chave === 'EMAIL') {
                const emailEmUso = await this.validaEmail(String(valor));
                if (emailEmUso && usuario.EMAIL !== valor) {
                    throw new Error("Email já cadastrado para outro usuário");
                }
                usuario.EMAIL = String(valor);
                continue;
            }
            (usuario as any)[chave] = valor;
        }

         return this.usersRepository.save(usuario)
        .then((_result)=> {
            return {
                data: usuario.ID,
                message: "Usuário alterado com sucesso"
            };
        })
        .catch((error)=>{
            throw new Error('Erro ao alterar usuário:', error.message);
        });
    }

    async remover(id: string): Promise<any> {
        const usuario =  await this.localizaID(id);

        return this.usersRepository.remove(usuario)
        .then((result)=> {
            return {
                data: usuario.ID,
                message: "Usuário removido com sucesso"
            };
        })
        .catch((error)=>{
            throw new Error('Erro ao excluir usuário:',error.message);
        });
    }

    async buscaEmail(email:string){
        const possivelUsuario = await this.usersRepository.findOne({
            where: { EMAIL: email },
            relations: ['MANGAS'],
        });
        if (!possivelUsuario){
            throw new Error("Usuario não localizado")
        }
        return possivelUsuario;
    }

    async validaLogin(email: string, senha: string): Promise<USERS | null> {
        try {
            const possivelUsuario = await this.buscaEmail(email);
            if (possivelUsuario.login(senha)) {
                return possivelUsuario;
            }
            return null;
        } catch {
            return null;
        }
    }
}