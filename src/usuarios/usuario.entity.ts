import * as bcrypt from 'bcrypt';
import { Column, Entity, OneToMany, PrimaryColumn, Relation } from 'typeorm';
import { MANGAS } from '../manga/manga.entity.js';

@Entity()
export class USERS {
    @PrimaryColumn()
    ID: string;

    @Column({length: 255, unique: true})
    EMAIL: string;

    @Column({length: 50, unique: true})
    USERNAME: string;

    @Column({length: 255})
    PASSWORDHASH: string;

    @Column({length: 100})
    DISPLAY_NAME: string;

    @Column({type: 'text', nullable: true})
    BIO: string;

    @Column({length: 255})
    AVATAR_URL: string;

    @Column({length: 100})
    CITY: string;

    @Column({length: 255})
    STATE: string;

    @Column({length: 20})
    PHONE_NUMBER: string;

    @OneToMany(() => MANGAS, manga => manga.OWNER)
    MANGAS: MANGAS[];

    async trocaSenha(senha:string){
        const saltOrRounds = 10;

        this.PASSWORDHASH = await bcrypt.hashSync(senha, saltOrRounds);
    }

    login(senha: string) {
        let result = bcrypt.compareSync(senha, this.PASSWORDHASH);
        return result;
    }

}