import {Column, Entity, PrimaryGeneratedColumn} from 'typeorm';

@Entity('user')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({type: 'varchar', nullable: false, length: 100, unique: true})
  username: string;

  @Column({type: 'varchar', nullable: false, length: 250, unique: true})
  email: string;

  @Column({type: 'varchar', nullable: false, length: 250, unique: true})
  password: string;
}
