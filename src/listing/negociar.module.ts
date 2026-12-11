import { Module } from '@nestjs/common';
import { NegociacaoController } from './negociar.controller.js';
import { NegociacaoService } from './negociar.service.js';
import { estadoNegociacaoValidator } from './validator/estadoNegociacao.validator.js';
import { tiposNegociacoesValidator } from './validator/tiposNegociacoes.validator.js';
import { databaseModule } from '../database/database.module.js';
import { NegociacaoProviders } from './negociar.providers.js';
import { MangaProviders } from '../manga/manga.providers.js';
import { UsuarioProviders } from '../usuarios/usuario.providers.js';
import { UsuarioService } from '../usuarios/usuario.service.js';
import { MangaService } from '../manga/manga.service.js';
import { FilesModule } from '../files/files.module.js';

@Module({
  imports: [databaseModule, FilesModule],
  controllers: [NegociacaoController],
  providers: [NegociacaoService, tiposNegociacoesValidator, estadoNegociacaoValidator, ...NegociacaoProviders, MangaService, ...MangaProviders, UsuarioService, ...UsuarioProviders],
  exports: [NegociacaoService, ...NegociacaoProviders, ...MangaProviders, ...UsuarioProviders],
})
export class NegociacaoModule {}
