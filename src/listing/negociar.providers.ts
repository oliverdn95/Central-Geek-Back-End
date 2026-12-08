import { DataSource } from 'typeorm';
import { LISTINGS } from './negociar.entity.js';

export const NegociacaoProviders = [
  {
    provide: 'LISTINGS_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(LISTINGS),
    inject: ['DATA_SOURCE'],
  },
];
