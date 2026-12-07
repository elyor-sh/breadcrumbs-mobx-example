import { observer } from "mobx-react-lite";
import { Link } from "react-router";

import { useProfilePageModuleContext } from "@/profile/provider/config";
import { ProfileVM } from "@/profile/view-model";
import { ErrorMessage, Loader, PageTitle } from "@/shared/ui/state";

export const Profile = observer(() => {
  const { vm } = useProfilePageModuleContext(ProfileVM);
  const { user, posts } = vm.model;

  if (vm.loadProfile.state.loading) return <Loader />;
  if (vm.loadProfile.state.error) {
    return <ErrorMessage error={vm.loadProfile.state.error} />;
  }
  if (!user) return null;

  return (
    <>
      <PageTitle>{user.name}</PageTitle>
      <dl className="mb-8 grid gap-x-6 gap-y-2 rounded-xl border border-slate-200 bg-white p-4 text-sm sm:grid-cols-2">
        <Field label="Username" value={`@${user.username}`} />
        <Field label="Email" value={user.email} />
        <Field label="Телефон" value={user.phone} />
        <Field label="Компания" value={user.company.name} />
      </dl>

      <h2 className="mb-3 font-semibold">Посты ({posts.length})</h2>
      <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              to={`/users/${user.id}/posts/${post.id}`}
              className="block px-4 py-3 text-sm transition-colors hover:bg-slate-50"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
});

Profile.displayName = "Profile";

const Field = ({ label, value }: { label: string; value: string }) => (
  <div>
    <dt className="text-slate-500">{label}</dt>
    <dd className="font-medium">{value}</dd>
  </div>
);
