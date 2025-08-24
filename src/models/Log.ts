import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity('logs')
export class Log {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.logs)
  user: User;

  @Column()
  action: string;

  @Column()
  timestamp: Date;
}