import { PageTitle } from "@/shared/ui/state";
import { UserSearch } from "@/users/features/search";
import { UsersProvider } from "@/users/provider";
import { UserList } from "@/users/ui/list";

export const UsersPage = () => {
  return (
    <UsersProvider>
      <PageTitle>Пользователи</PageTitle>
      <div className="mb-4">
        <UserSearch />
      </div>
      <UserList />
    </UsersProvider>
  );
};
