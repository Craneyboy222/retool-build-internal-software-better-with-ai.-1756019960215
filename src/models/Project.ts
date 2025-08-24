import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from './User';
import { Tool } from './Tool';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.projects)
  user: User;

  @Column()
  name: string;

  @Column('text')
  description: string;

  @OneToMany(() => Tool, tool => tool.project)
  tools: Tool[];
}