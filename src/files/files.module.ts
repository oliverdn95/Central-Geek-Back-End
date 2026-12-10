import { Module } from '@nestjs/common';
import { filesProviders } from './files.providers.js';
import { FilesService } from './files.service.js';
import { FilesController } from './files.controller.js';
import { databaseModule } from '../database/database.module.js';

@Module({
  imports: [databaseModule],
  controllers: [FilesController],
  providers: [...filesProviders, FilesService],
  exports: [...filesProviders, FilesService],
})
export class FilesModule {}
