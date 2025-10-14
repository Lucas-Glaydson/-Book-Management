import { Entity, Column, CreateDateColumn, UpdateDateColumn, PrimaryColumn } from 'typeorm';

@Entity()
export class Book {
  @PrimaryColumn({ name: 'book_id' })
  bookId: string;

  @Column({ name: 'user_email' })
  userEmail: string;

  @Column({ name: 'is_favorite', nullable: true })
  isFavorite?: boolean;

  @Column({ nullable: true })
  status?: 'available' | 'borrowed' | 'reserved';

  @CreateDateColumn({ name: 'reserved_at', type: 'timestamptz', nullable: true })
  reservedAt?: Date;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;
}
