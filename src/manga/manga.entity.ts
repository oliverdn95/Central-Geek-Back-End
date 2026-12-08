import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryColumn, type Relation } from "typeorm";
import { USERS } from "../usuarios/usuario.entity.js";
import { LISTINGS } from "../listing/negociar.entity.js";

@Entity({ name: "MANGAS" })
export class MANGAS {
    @PrimaryColumn()
    ID: string;

    @Column({ length: 255 })
    TITLE: string;

    @Column('int')
    VOLUME_NUMBER: number;

    @Column({ length: 13 })
    ISBN: string;

    @Column({ length: 255 })
    AUTHOR: string;

    @Column({ length: 255 })
    PUBLISHER: string;

    @Column({ length: 255 })
    GENRE: string;

    @Column({ length: 255 })
    SYNOPSIS: string;

    @Column({ length: 255 })
    COVER_IMAGE_URL: string;

    @Column({ length: 255 })
    USE_CONDITION: string;

    @ManyToOne(() => USERS, usuario => usuario.MANGAS, {eager: true})
    @JoinColumn({ name: "OWNER_ID", referencedColumnName: "ID" })
    OWNER: Relation<USERS>;

    @OneToOne(() => LISTINGS, listing => listing.MANGA)
    LISTING: Relation<LISTINGS>;

    @Column({ type: "text", nullable: true })
    NOTES?: string;
}