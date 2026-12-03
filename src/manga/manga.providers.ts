import { DataSource } from 'typeorm';
import { MANGAS } from './manga.entity.js';

export const MangaProviders = [
  {
    provide: 'MANGAS_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(MANGAS),
    inject: ['DATA_SOURCE'],
  },
];
