import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from './User';
import { Product } from './Product';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('timestamp')
  orderDate: Date;

  @ManyToOne(type => User, user => user.orders)
  user: User;

  @OneToMany(type => Product, product => product.id)
  products: Product[];

  // Add indexes and constraints as needed
}
