import type { CardType, ColumnType } from "../app/state/ducks";
import generateId from "../app/views/shared/utils/generateId";

export const initialCards: CardType[] = [
  {
    columnId: "0",
    title: "Lorem ipsum dolor sit amet consecte",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo maxime, quasi molestiae explicabo consectetur accusantium culpa voluptatibus, quos nam natus asperiores voluptates dolorum eum totam, est omnis ex labore at.",
    comments: [
      {
        author: "Anonymous",
        date: new Date().toISOString(),
        body: "consectetur adipisicing elit. Nemo maxime, quasi molestiae",
        id: generateId(),
      },
      {
        author: "user-2223",
        date: new Date().toISOString(),
        body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo maxime, quasi molestiae explicabo consectetur accusantium culpa voluptatibus, quos nam natus asperiores voluptates dolorum eum totam, est omnis ex labore at.",
        id: generateId(),
      },
    ],
    shared: [],
    author: "Anonymous",
    date: new Date().toISOString(),
    id: generateId(),
  },
  {
    columnId: "0",
    title: "ipsum dolor sit amet consecte",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo maxime, quasi molestiae explicabo consectetur accusantium culpa voluptatibus, quos nam natus asperiores voluptates dolorum eum totam, est omnis ex labore at.",
    comments: [],
    shared: [],
    author: "Anonymous",
    date: new Date().toISOString(),
    id: generateId(),
  },
];

export const initialColumns: ColumnType[] = [
  { name: "TODO", id: "0" },
  { name: "In Progress", id: "1" },
  { name: "Testing", id: "2" },
  { name: "Done", id: "3" },
];

export const emptyCard: CardType = {
  columnId: "0",
  title: "",
  author: "",
  description: "",
  comments: [],
  shared: [],
  date: "",
  id: "",
};
