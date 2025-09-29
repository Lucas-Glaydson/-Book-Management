import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { UserBook } from 'src/user-book/model/user-book.model';

@Entity()
export class Book {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ nullable: true })
  subtitle?: string;

  @Column("text", { array: true, nullable: true })
  authors?: string[];

  @Column({ nullable: true })
  publisher?: string;

  @Column({ name: 'published_date', nullable: true })
  publishedDate?: string;

  @Column({ type: "text", nullable: true })
  description?: string;

  @Column({ name: 'isbn_13', nullable: true })
  isbn13?: string;

  @Column({ name: 'isbn_10', nullable: true })
  isbn10?: string;

  @Column({ name: 'page_count', nullable: true })
  pageCount?: number;

  @Column("text", { array: true, nullable: true })
  categories?: string[];

  @Column({ name: 'average_rating', type: "float", nullable: true })
  averageRating?: number;

  @Column({ name: 'ratings_count', nullable: true })
  ratingsCount?: number;

  @Column({ nullable: true })
  language?: string;

  @Column({ name: 'thumbnail', nullable: true })
  thumbnail?: string;

  @Column({ name: 'info_link', nullable: true })
  infoLink?: string;

  @Column({ name: 'preview_link', nullable: true })
  previewLink?: string;

  @Column({
    type: "enum",
    enum: ["available", "borrowed", "reserved"],
    default: "available"
  })
  status: "available" | "borrowed" | "reserved";

  @OneToMany(() => UserBook, (userBook) => userBook.book)
  userBooks: UserBook[];
}