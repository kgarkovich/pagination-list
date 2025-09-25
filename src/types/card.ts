export interface ICard {
  id: string;
  date: string;
  title: string;
  message: string;
  imgUrl?: string;
}

export interface ICardsResponse {
  data: ICard[];
  meta: {
    count: number;
    currentPage: number;
    itemsPerPage: number;
  };
}
