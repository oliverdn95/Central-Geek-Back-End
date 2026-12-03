import { Module } from '@nestjs/common';
import { UsuarioController } from './usuario.controller.js';
import { UsuarioService } from './usuario.service.js';
import { emailUnicoValidator } from './validator/emailUnico.validator.js';
import { senhaForteValidator } from './validator/senhaForte.validator.js';
import { databaseModule } from '../database/database.module.js';
import { UsuarioProviders } from './usuario.providers.js';

@Module({
  imports: [databaseModule],
  controllers: [UsuarioController],
  providers: [UsuarioService, senhaForteValidator , emailUnicoValidator, ...UsuarioProviders],
  exports: [UsuarioService, senhaForteValidator , emailUnicoValidator, ...UsuarioProviders]
})
export class UsuarioModule {}
