import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity('files')
export class FILES {
  @PrimaryColumn()
  ID: string;

  @Column({ length: 255, nullable: true })
  FILE_NAME: string;

  @Column({ length: 255, nullable: true })
  CONTENT_LENGTH: string;

  @Column({ length: 255, nullable: true })
  CONTENT_TYPE: string;

  @Column({ length: 255, nullable: true })
  URL: string;
}
