import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity()
export class Notification {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  message: string;

  @Column('boolean')
  isRead: boolean;

  @Column('timestamp')
  timestamp: Date;

  @ManyToOne(type => User, user => user.notifications)
  user: User;

  // Ensure performance with necessary indexes
}
