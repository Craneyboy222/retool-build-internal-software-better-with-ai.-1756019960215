import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';
import { Product } from './Product';

@Entity()
export class Review {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  content: string;

  @Column('decimal')
  rating: number;

  @ManyToOne(type => User, user => user.reviews)
  user: User;

  @ManyToOne(type => Product, product => product.reviews)
  product: Product;

  // Indexes and constraints to ensure performance and data quality
}
