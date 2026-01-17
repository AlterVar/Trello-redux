interface UsersType {
  currentUser: string;
  users: UserType[];
}
interface UserType {
  username: string;
  id: string;
}

export type {UserType, UsersType}