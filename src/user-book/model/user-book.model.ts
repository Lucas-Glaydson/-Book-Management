import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Unique } from 'typeorm';
import { Book } from 'src/book/model/book.model';
import { User } from 'src/user/model/user';

@Entity()
@Unique(["user", "book"])
export class UserBook {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  user: User;

  @ManyToOne(() => Book, (book) => book.userBooks, { onDelete: "CASCADE" })
  book: Book;

  @Column({ default: false })
  isFavorite: boolean;

  @Column({ default: false })
  isReserved: boolean;

  @Column({
    type: "enum",
    enum: ["wishlist", "reading", "completed"],
    default: "wishlist"
  })
  readingStatus: "wishlist" | "reading" | "completed";
}