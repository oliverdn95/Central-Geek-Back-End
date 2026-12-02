// MockData.ts
// Central Geek — dados fictícios para desenvolvimento do MVP.
//
// Escopo coberto:
// - Usuários: cadastro/login, perfil e proprietário dos anúncios.
// - Mangás: catálogo + dados mínimos para representar exemplares da coleção.
// - Listings: anúncios ativos, negociando, concluídos e cancelados.
// - Relacionamentos: Listing.userID -> User.ID | Listing.mangaID -> Manga.ID.
//
// Observação:
// A documentação do projeto separa Obra, Volume, Exemplar e Anúncio.
// Como este mock foi solicitado especificamente para Users, Mangas e Listings,
// a entIDade Manga abaixo representa o item de catálogo/volume que será usado
// pelo frontend do MVP. Em uma implementação Prisma completa, isso pode ser
// normalizado posteriormente em manga_TITLEs, manga_volumes e user_mangas.

export interface User {
  ID: string;
  EMAIL: string;
  USERNAME: string;
  PASSWORDHASH: string;
  DISPLAY_NAME: string;
  BIO: string;
  AVATAR_URL: string;
  CITY: string;
  STATE: string;
  PHONE_NUMBER: string;
}

export interface Manga {
  ID: string;
  TITLE: string;
  VOLUME_NUMBER: number;
  ISBN: string;
  AUTHOR: string;
  PUBLISHER: string;
  GENRE: string;
  SYNOPSIS: string;
  COVER_IMAGE_URL: string;
  USE_CONDITION: string;
  OWNER_ID: string;
  NOTES?: string;
}

export interface Listing {
  ID: string;
  userID: string;
  mangaID: string;
  type: string;
  status: string;
  description: string;
  price: number | null;
  CITY: string;
  STATE: string;
}

// -----------------------------------------------------------------------------
// USERS
// -----------------------------------------------------------------------------

export const Users: User[] = [
  {
    ID: 'user-001',
    EMAIL: 'rafael.silva@example.com',
    USERNAME: 'rafaelcolecionador',
    PASSWORDHASH: '$argon2ID$v=19$MOCK_HASH_USER_001',
    DISPLAY_NAME: 'Rafael Silva',
    BIO: 'Colecionador de mangás e fã de shonen. Procuro completar minhas coleções.',
    AVATAR_URL: 'https://i.pravatar.cc/150?img=12',
    CITY: 'São Paulo',
    STATE: 'SP',
    PHONE_NUMBER: '(11) 91234-5678',
  },
  {
    ID: 'user-002',
    EMAIL: 'marina.costa@example.com',
    USERNAME: 'marinaleitora',
    PASSWORDHASH: '$argon2ID$v=19$MOCK_HASH_USER_002',
    DISPLAY_NAME: 'Marina Costa',
    BIO: 'Leitora casual. Gosto de descobrir histórias novas e participar de doações.',
    AVATAR_URL: 'https://i.pravatar.cc/150?img=47',
    CITY: 'Campinas',
    STATE: 'SP',
    PHONE_NUMBER: '(19) 98765-4321',
  },
  {
    ID: 'user-003',
    EMAIL: 'diego.almeIDa@example.com',
    USERNAME: 'diego.geek',
    PASSWORDHASH: '$argon2ID$v=19$MOCK_HASH_USER_003',
    DISPLAY_NAME: 'Diego AlmeIDa',
    BIO: 'Geek e colecionador. Tenho alguns volumes repetIDos para trocar.',
    AVATAR_URL: 'https://i.pravatar.cc/150?img=33',
    CITY: 'Bauru',
    STATE: 'SP',
    PHONE_NUMBER: '(14) 98765-4321',
  },
  {
    ID: 'user-004',
    EMAIL: 'fernanda.souza@example.com',
    USERNAME: 'fernandadesapega',
    PASSWORDHASH: '$argon2ID$v=19$MOCK_HASH_USER_004',
    DISPLAY_NAME: 'Fernanda Souza',
    BIO: 'Ex-colecionadora liberando espaço na estante.',
    AVATAR_URL: 'https://i.pravatar.cc/150?img=44',
    CITY: 'Ribeirão Preto',
    STATE: 'SP',
    PHONE_NUMBER: '(14) 98765-4321',
  },
  {
    ID: 'user-005',
    EMAIL: 'lucas.mendes@example.com',
    USERNAME: 'lucasotaku',
    PASSWORDHASH: '$argon2ID$v=19$MOCK_HASH_USER_005',
    DISPLAY_NAME: 'Lucas Mendes',
    BIO: 'Fã de clássicos e seinen. Aberto a trocas por volumes que ainda não tenho.',
    AVATAR_URL: 'https://i.pravatar.cc/150?img=68',
    CITY: 'Curitiba',
    STATE: 'PR',
    PHONE_NUMBER: '(41) 98765-4321',
  },
];

// -----------------------------------------------------------------------------
// MANGAS
// -----------------------------------------------------------------------------

export const Mangas: Manga[] = [
  {
    ID: 'manga-001',
    TITLE: 'One Piece',
    VOLUME_NUMBER: 42,
    ISBN: '9788573519870',
    AUTHOR: 'Eiichiro Oda',
    PUBLISHER: 'Panini',
    GENRE: 'Shonen',
    SYNOPSIS: 'Luffy e sua tripulação continuam sua jornada em busca do One Piece.',
    COVER_IMAGE_URL: 'https://placehold.co/300x450?text=One+Piece+42',
    USE_CONDITION: 'BOM',
    OWNER_ID: 'user-001',
    NOTES: 'Pequenos sinais de uso na lombada.',
  },
  {
    ID: 'manga-002',
    TITLE: 'Naruto',
    VOLUME_NUMBER: 15,
    ISBN: '9788577871233',
    AUTHOR: 'Masashi Kishimoto',
    PUBLISHER: 'Panini',
    GENRE: 'Shonen',
    SYNOPSIS: 'Naruto e seus companheiros enfrentam novos desafios durante sua formação ninja.',
    COVER_IMAGE_URL: 'https://placehold.co/300x450?text=Naruto+15',
    USE_CONDITION: 'COMO_NOVO',
    OWNER_ID: 'user-002',
  },
  {
    ID: 'manga-003',
    TITLE: 'Jujutsu Kaisen',
    VOLUME_NUMBER: 8,
    ISBN: '9786555123456',
    AUTHOR: 'Gege Akutami',
    PUBLISHER: 'Panini',
    GENRE: 'Shonen',
    SYNOPSIS: 'Yuji e os feiticeiros continuam enfrentando maldições cada vez mais perigosas.',
    COVER_IMAGE_URL: 'https://placehold.co/300x450?text=Jujutsu+Kaisen+8',
    USE_CONDITION: 'NOVO',
    OWNER_ID: 'user-003',
  },
  {
    ID: 'manga-004',
    TITLE: 'Death Note',
    VOLUME_NUMBER: 3,
    ISBN: '9788573515551',
    AUTHOR: 'Tsugumi Ohba',
    PUBLISHER: 'JBC',
    GENRE: 'Seinen',
    SYNOPSIS: 'Light Yagami continua sua disputa intelectual enquanto L tenta descobrir sua IDentIDade.',
    COVER_IMAGE_URL: 'https://placehold.co/300x450?text=Death+Note+3',
    USE_CONDITION: 'BOM',
    OWNER_ID: 'user-004',
    NOTES: 'Edição antiga, mas bem conservada.',
  },
  {
    ID: 'manga-005',
    TITLE: 'Fullmetal Alchemist',
    VOLUME_NUMBER: 10,
    ISBN: '9788545701234',
    AUTHOR: 'Hiromu Arakawa',
    PUBLISHER: 'JBC',
    GENRE: 'Shonen',
    SYNOPSIS: 'Os irmãos Elric avançam em sua busca pela Pedra Filosofal e pela verdade.',
    COVER_IMAGE_URL: 'https://placehold.co/300x450?text=Fullmetal+Alchemist+10',
    USE_CONDITION: 'REGULAR',
    OWNER_ID: 'user-005',
    NOTES: 'Algumas marcas externas de uso.',
  },
  {
    ID: 'manga-006',
    TITLE: 'Attack on Titan',
    VOLUME_NUMBER: 6,
    ISBN: '9788545705670',
    AUTHOR: 'Hajime Isayama',
    PUBLISHER: 'Panini',
    GENRE: 'Seinen',
    SYNOPSIS: 'A humanIDade luta para sobreviver enquanto novos mistérios sobre os titãs surgem.',
    COVER_IMAGE_URL: 'https://placehold.co/300x450?text=Attack+on+Titan+6',
    USE_CONDITION: 'COMO_NOVO',
    OWNER_ID: 'user-001',
  },
];

// -----------------------------------------------------------------------------
// LISTINGS
// -----------------------------------------------------------------------------

export const Listings: Listing[] = [
  {
    ID: 'listing-001',
    userID: 'user-001',
    mangaID: 'manga-001',
    type: 'TROCA',
    status: 'ATIVO',
    description: 'Volume 42 de One Piece em bom estado. Procuro outro volume de One Piece que esteja faltando na minha coleção.',
    price: null,
    CITY: 'São Paulo',
    STATE: 'SP',
  },
  {
    ID: 'listing-002',
    userID: 'user-002',
    mangaID: 'manga-002',
    type: 'DOACAO',
    status: 'ATIVO',
    description: 'Doação de Naruto Vol. 15. Exemplar muito bem conservado e pronto para encontrar um novo leitor.',
    price: null,
    CITY: 'Campinas',
    STATE: 'SP',
  },
  {
    ID: 'listing-003',
    userID: 'user-003',
    mangaID: 'manga-003',
    type: 'EMPRESTIMO',
    status: 'NEGOCIANDO',
    description: 'Empréstimo de Jujutsu Kaisen Vol. 8 por até 30 dias. Retirada combinada em local público.',
    price: null,
    CITY: 'Bauru',
    STATE: 'SP',
  },
  {
    ID: 'listing-004',
    userID: 'user-004',
    mangaID: 'manga-004',
    type: 'DESAPEGO',
    status: 'ATIVO',
    description: 'Death Note Vol. 3 para desapego. Edição antiga, com sinais normais de uso, mas totalmente legível.',
    price: 18.9,
    CITY: 'Ribeirão Preto',
    STATE: 'SP',
  },
  {
    ID: 'listing-005',
    userID: 'user-005',
    mangaID: 'manga-005',
    type: 'TROCA',
    status: 'CONCLUIDO',
    description: 'Fullmetal Alchemist Vol. 10 que já foi negociado com outro usuário.',
    price: null,
    CITY: 'Curitiba',
    STATE: 'PR',
  },
  {
    ID: 'listing-006',
    userID: 'user-001',
    mangaID: 'manga-006',
    type: 'DESAPEGO',
    status: 'CANCELADO',
    description: 'Anúncio cancelado pelo proprietário antes da conclusão da negociação.',
    price: 25,
    CITY: 'São Paulo',
    STATE: 'SP',
  },
];

// -----------------------------------------------------------------------------
// HELPERS — úteis para telas e testes do MVP
// -----------------------------------------------------------------------------

export const getUserByID = (userID: string) =>
  Users.find((user) => user.ID === userID);

export const getMangaByID = (mangaID: string) =>
  Mangas.find((manga) => manga.ID === mangaID);

export const getListingByID = (listingID: string) =>
  Listings.find((listing) => listing.ID === listingID);

export const getActiveListings = () =>
  Listings.filter((listing) => listing.status === 'ATIVO');

export const getListingsByType = (type: string) =>
  Listings.filter(
    (listing) => listing.type === type && listing.status === 'ATIVO'
  );

export const getListingsByUserID = (userID: string) =>
  Listings.filter((listing) => listing.userID === userID);

export const getListingDetails = (listingID: string) => {
  const listing = getListingByID(listingID);

  if (!listing) return undefined;

  return {
    ...listing,
    user: getUserByID(listing.userID),
    manga: getMangaByID(listing.mangaID),
  };
};
