import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Project } from './Project';

@Entity('tools')
export class Tool {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Project, project => project.tools)
  project: Project;

  @Column()
  name: string;

  @Column()
  type: string;

  @Column('json')
  configuration: object;
}