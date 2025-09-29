import { Controller } from '@nestjs/common';
import { UserBookService } from './user-book.service';

@Controller('user-book')
export class UserBookController {
  constructor(private readonly userBookService: UserBookService) {}
}
