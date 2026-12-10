import { Body, Controller, Delete, Get, Param, Post, Put, UploadedFile, UseInterceptors } from "@nestjs/common";
import { FileInterceptor } from '@nestjs/platform-express';
import multerConfig from '../files/multer-config.js';
import { UsuarioService } from "./usuario.service.js";
import { criaUsuarioDTO } from "./dto/criaUsuario.dto.js";
import { alteraUsuarioDTO } from "./dto/alteraUsuario.dto.js";
import { LoginUsuarioDTO } from "./dto/login.dto.js";
import { ApiTags } from "@nestjs/swagger";

@ApiTags("usuario")
@Controller('/usuarios')
export class UsuarioController {

    constructor(private usuarios: UsuarioService) {

    }

    @Post('login')
    async loginUsuario(@Body() login: LoginUsuarioDTO) {
        const usuario = await this.usuarios.validaLogin(login.EMAIL, login.PASSWORDHASH);
        if (usuario) {
            return {
                message: "Login efetuado com sucesso",
                usuario: {
                    ID: usuario.ID,
                    USERNAME: usuario.USERNAME,
                    DISPLAY_NAME: usuario.DISPLAY_NAME,
                    EMAIL: usuario.EMAIL,
                    BIO: usuario.BIO,
                    AVATAR_URL: usuario.AVATAR_URL,
                    CITY: usuario.CITY,
                    STATE: usuario.STATE,
                    PHONE_NUMBER: usuario.PHONE_NUMBER,
                }
            };
        } else {
            return {
                message: "Email ou senha incorretos",
                usuario: null
            }
        }
    }

    @Post()
    @UseInterceptors(FileInterceptor('arquivo', multerConfig))
    async cadastroUsuario(@UploadedFile() avatarFile: Express.Multer.File, @Body() dadosUsuario: criaUsuarioDTO) {
        let retorno = await this.usuarios.inserir(dadosUsuario, avatarFile);
        if (retorno) {
            return {
                message: "Cadastro efetuado com sucesso",
                usuario: retorno
            }
        } else {
            return {
                message: "Cadastro não efetuado",
                usuario: null
            };
        }

    }

    @Get('/:id')
    async retornarUsuarioID(@Param('id') id: string) {
        const resposta = await this.usuarios.localizaID(id);

        return resposta ? { message: "Usuario encontrado", usuario: resposta } : { message: "Usuário não encontrado, tente novamente" };
    }

    @Put("/:id")
    @UseInterceptors(FileInterceptor('arquivo', multerConfig))
    async atualizaUsuario(@Param("id") id: string, @Body() novosDados: alteraUsuarioDTO, @UploadedFile() avatarFile: Express.Multer.File) {
        const retorno = await this.usuarios.alterar(id, novosDados, avatarFile);

        if (retorno) {
            return {
                message: "usuario atualizado",
                id: retorno
            }
        } else {
            return {
                message: "usuario não atualizado",
                id: null
            }
        }
    }

    @Delete("/:id")
    async removeUsuario(@Param('id') id: string) {
        const usuarioRemovido = await this.usuarios.remover(id)
        return {
            usuario: usuarioRemovido,
            message: 'Usuário removido.'
        }
    }
}