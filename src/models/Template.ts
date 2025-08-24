import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity('templates')
export class Template {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.templates)
  user: User;

  @Column()
  name: string;

  @Column('text')
  content: string;
}