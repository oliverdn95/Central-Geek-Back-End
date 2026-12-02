import { Inject, Injectable } from "@nestjs/common";
import { USERS } from "./usuario.entity.js";
import { v4 as uuid } from "uuid";
import { alteraUsuarioDTO } from "./dto/alteraUsuario.dto.js";
import { criaUsuarioDTO } from "./dto/criaUsuario.dto.js";
import { Repository } from "typeorm";

@Injectable()
export class UsuarioService{

    constructor(
        @Inject('USERS_REPOSITORY') 
        private usersRepository: Repository<USERS>
    ){}


    async inserir(dadosUsuario:criaUsuarioDTO): Promise<any>{
        let usuario = new USERS();
        usuario.ID = uuid();
        usuario.EMAIL = dadosUsuario.EMAIL;
        usuario.USERNAME = dadosUsuario.USERNAME;
        await usuario.trocaSenha(dadosUsuario.PASSWORDHASH);
        usuario.PASSWORDHASH = dadosUsuario.PASSWORDHASH;
        usuario.DISPLAY_NAME = dadosUsuario.DISPLAY_NAME;
        usuario.BIO = dadosUsuario.BIO;
        usuario.AVATAR_URL = dadosUsuario.AVATAR_URL;
        usuario.CITY = dadosUsuario.CITY;
        usuario.STATE = dadosUsuario.STATE;
        usuario.PHONE_NUMBER = dadosUsuario.PHONE_NUMBER;


        return this.usersRepository.save(usuario)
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

    async alterar(id: string, dados: alteraUsuarioDTO):Promise<any>{
        const usuario = await this.localizaID(id);

        Object.entries(dados).forEach(
            ([chave, valor]) => {
                if(chave === 'id')  return;
                else if (valor === undefined) return;
                (usuario as any)[chave] = valor;
            }
        );

         return this.usersRepository.save(usuario)
        .then((result)=> {
            return {
                data: usuario.ID,
                message: "Usuário alterado com sucesso"
            };
        })
        .catch((error)=>{
            throw new Error('Erro ao alterar usuário:',error.message);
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
        });
        if (!possivelUsuario){
            throw new Error("Usuario não localizado")
        }
        return possivelUsuario;
    }

    async validaLogin(email:string, senha:string){
        const possivelUsuario = await this.buscaEmail(email);
        return possivelUsuario.login(senha) ? possivelUsuario : null
    }
}