import { GetBookDto } from "../dto/get-book.dto";
import { Book } from "../model/book.model";

export function convertDataToDto(
  items: any[],
  existingBooksMap: Map<string, Book>,
  email?: string
): GetBookDto[] {
  return items.map((item: any) => {
    const volumeInfo = item.volumeInfo || {};
    const identifiers = volumeInfo.industryIdentifiers || [];

    return {
      id: item.id,
      title: volumeInfo.title,
      subtitle: volumeInfo.subtitle,
      authors: volumeInfo.authors || [],
      publisher: volumeInfo.publisher,
      publishedDate: volumeInfo.publishedDate,
      description: volumeInfo.description,
      isbn13: identifiers.find((i: any) => i.type === 'ISBN_13')?.identifier,
      isbn10: identifiers.find((i: any) => i.type === 'ISBN_10')?.identifier,
      pageCount: volumeInfo.pageCount,
      categories: volumeInfo.categories || [],
      averageRating: volumeInfo.averageRating,
      ratingsCount: volumeInfo.ratingsCount,
      language: volumeInfo.language,
      thumbnail: volumeInfo.imageLinks?.thumbnail,
      infoLink: volumeInfo.infoLink,
      previewLink: volumeInfo.previewLink,
      book: email && existingBooksMap.has(String(item.id))
        ? existingBooksMap.get(String(item.id))
        : null,
    } as GetBookDto;
  });
}

export function convertOneDataToDto(
  item: any,
  existingBook:  Book | null
): GetBookDto {
  const volumeInfo = item.volumeInfo || {};
  const identifiers = volumeInfo.industryIdentifiers || [];

  const getBookDto: GetBookDto = {
    id: item.id,
    title: volumeInfo.title,
    subtitle: volumeInfo.subtitle,
    authors: volumeInfo.authors || [],
    publisher: volumeInfo.publisher,
    publishedDate: volumeInfo.publishedDate,
    description: volumeInfo.description,
    isbn13: identifiers.find((i: any) => i.type === 'ISBN_13')?.identifier,
    isbn10: identifiers.find((i: any) => i.type === 'ISBN_10')?.identifier,
    pageCount: volumeInfo.pageCount,
    categories: volumeInfo.categories || [],
    averageRating: volumeInfo.averageRating,
    ratingsCount: volumeInfo.ratingsCount,
    language: volumeInfo.language,
    thumbnail: volumeInfo.imageLinks?.thumbnail,
    infoLink: volumeInfo.infoLink,
    previewLink: volumeInfo.previewLink,
    book: existingBook,
  }

  return getBookDto; 
}