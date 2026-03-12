import {User} from 'src/models/user/entity/user.entity';
import {Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from 'typeorm';

@Entity('task')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({type: 'varchar', nullable: false, length: 50})
  title: string;

  @Column({type: 'varchar', nullable: true, length: 2000})
  description?: string;

  @Column({type: 'boolean', nullable: false, default: false})
  completed: boolean;

  // Relazioni
  @ManyToOne(() => User, (user: User) => user.id, {
    nullable: false,
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE'
  })
  @JoinColumn({name: 'id_user'})
  user: User;
}
