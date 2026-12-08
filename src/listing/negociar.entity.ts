import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryColumn, type Relation } from "typeorm";
import { MANGAS } from "../manga/manga.entity.js";

@Entity()
export class LISTINGS {
    @PrimaryColumn()
    ID: string;

    @OneToOne(() => MANGAS, manga => manga.LISTING, { eager: true})
    @JoinColumn({ name: "MANGA_ID", referencedColumnName: "ID"})
    MANGA: Relation<MANGAS>;

    @Column({ length: 10 })
    TYPE: string;

    @Column({ length: 10 })
    CURRENT_STATUS: string;

    @Column({ type: 'text', nullable: true })
    DESCRIPTION: string;

    @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
    PRICE?: number | null;

    @Column({ length: 255 })
    CITY: string;

    @Column({ length: 255 })
    STATE: string;
}