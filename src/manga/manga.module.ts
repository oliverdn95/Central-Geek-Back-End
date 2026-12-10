import { Module } from '@nestjs/common';
import { MangaController } from './manga.controller.js';
import { MangaService } from './manga.service.js';
import { mangaCondition } from './validator/mangaCondition.validator.js';
import { MangaProviders } from './manga.providers.js';
import { UsuarioProviders } from '../usuarios/usuario.providers.js';
import { databaseModule } from '../database/database.module.js';
import { UsuarioService } from '../usuarios/usuario.service.js';
import { FilesModule } from '../files/files.module.js';
import { UsuarioModule } from '../usuarios/usuario.module.js';

@Module({
  imports: [databaseModule, UsuarioModule, FilesModule],
  controllers: [MangaController],
  providers: [MangaService, mangaCondition, ...MangaProviders],
  exports: [MangaService, mangaCondition, ...MangaProviders]
})
export class MangaModule { }
