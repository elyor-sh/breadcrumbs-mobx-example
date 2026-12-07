import { observer } from "mobx-react-lite";

import { UserSearchVM } from "@/users/features/search/view-model";
import { useUsersPageModuleContext } from "@/users/provider/config";

export const UserSearch = observer(() => {
  const { vm } = useUsersPageModuleContext(UserSearchVM);

  return (
    <input
      value={vm.search}
      onChange={(e) => vm.setSearch(e.target.value)}
      placeholder="Поиск по имени или email…"
      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500"
    />
  );
});

UserSearch.displayName = "UserSearch";
