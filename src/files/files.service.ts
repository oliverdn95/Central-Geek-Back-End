import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import type { Request } from 'express';
import { Repository } from 'typeorm';
import { FILES } from './files.entity.js';

@Injectable()
export class FilesService {
  constructor(
    @Inject('FILES_REPOSITORY')
    private filesRepository: Repository<FILES>,
  ) {}

  async salvarDados(file: Express.Multer.File, _req?: Request) {
    if (!file) {
      throw new BadRequestException('Nenhum arquivo foi enviado no campo "arquivo".');
    }

    const arquivo = new FILES();
    const [id] = file.filename.split('_id_');

    arquivo.ID = id;
    arquivo.FILE_NAME = file.originalname;
    arquivo.CONTENT_LENGTH = String(file.size);
    arquivo.CONTENT_TYPE = file.mimetype;
    arquivo.URL = file.filename;

    try {
      await this.filesRepository.save(arquivo);
      return {
        data: arquivo.ID,
        url: `/files/${arquivo.ID}`,
        message: 'Arquivo inserido!',
      };
    } catch (error) {
      throw new BadRequestException(
        'Houve um erro ao cadastrar o arquivo: ' +
          (error instanceof Error ? error.message : String(error)),
      );
    }
  }

  async listarTodos(): Promise<FILES[]> {
    return this.filesRepository.find();
  }

  async validaArquivo(ID: string): Promise<boolean> {
    if (!ID) {
      return false;
    }
    const possivelArquivo = await this.filesRepository.findOne({
      where: { ID },
    });
    return possivelArquivo !== null;
  }

  async localizar(ID: string): Promise<FILES | null> {
    const possivelArquivo = await this.filesRepository.findOne({
      where: { ID },
    });
    return possivelArquivo;
  }
}
