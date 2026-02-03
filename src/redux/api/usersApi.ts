export interface User {
  id: number;
  firstName: string;
  lastName: string;
}

export interface UsersApiResponse {
  users: User[];
}

export const fetchUsersApi = async (): Promise<UsersApiResponse> => {
  const res = await fetch("https://dummyjson.com/users");

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json();
};



