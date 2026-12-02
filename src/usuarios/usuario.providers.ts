import { DataSource } from 'typeorm';
import { USERS } from './usuario.entity.js';

export const UsuarioProviders = [
  {
    provide: 'USERS_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(USERS),
    inject: ['DATA_SOURCE'],
  },
];