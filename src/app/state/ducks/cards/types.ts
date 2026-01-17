interface CardType {
  columnId: string;
  title: string;
  author: string;
  description: string;
  comments: CommentType[] | [];
  shared: string[];
  date: string;
  id: string;
}

interface CommentType {
  id: string;
  author: string;
  body: string;
  date: string;
}

export type { CardType, CommentType };
