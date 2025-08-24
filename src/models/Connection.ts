import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity('connections')
export class Connection {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.connections)
  user: User;

  @Column()
  type: string;

  @Column('json')
  details: object;
}