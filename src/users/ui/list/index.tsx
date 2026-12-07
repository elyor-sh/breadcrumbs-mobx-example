import { observer } from "mobx-react-lite";
import { Link } from "react-router";

import { ErrorMessage, Loader } from "@/shared/ui/state";
import { useUsersPageModuleContext } from "@/users/provider/config";
import { UserListVM } from "@/users/view-model";

export const UserList = observer(() => {
  const { vm } = useUsersPageModuleContext(UserListVM);

  if (vm.loadUsers.state.loading) return <Loader />;
  if (vm.loadUsers.state.error) {
    return <ErrorMessage error={vm.loadUsers.state.error} />;
  }
  if (!vm.users.length) {
    return <p className="py-6 text-sm text-slate-500">Никого не нашли</p>;
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {vm.users.map((user) => (
        <li key={user.id}>
          <Link
            to={`/users/${user.id}`}
            className="block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-slate-400 hover:shadow-sm"
          >
            <div className="font-medium">{user.name}</div>
            <div className="text-sm text-slate-500">{user.email}</div>
          </Link>
        </li>
      ))}
    </ul>
  );
});

UserList.displayName = "UserList";
