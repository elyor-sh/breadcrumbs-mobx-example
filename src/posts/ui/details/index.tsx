import { observer } from "mobx-react-lite";
import { Link } from "react-router";

import { usePostPageModuleContext } from "@/posts/provider/config";
import { PostDetailsVM } from "@/posts/view-model";
import { ErrorMessage, Loader, PageTitle } from "@/shared/ui/state";

export const PostDetails = observer(() => {
  const { vm } = usePostPageModuleContext(PostDetailsVM);
  const { comments, author } = vm.model;
  const { post } = vm;

  if (vm.loadPost.state.loading) return <Loader />;
  if (vm.loadPost.state.error) {
    return <ErrorMessage error={vm.loadPost.state.error} />;
  }
  if (!post) return null;

  return (
    <article>
      <PageTitle>{post.title}</PageTitle>
      {author && (
        <p className="mb-4 text-sm text-slate-500">
          Автор:{" "}
          <Link
            to={`/users/${author.id}`}
            className="text-blue-600 hover:underline"
          >
            {author.name}
          </Link>
        </p>
      )}
      <p className="mb-8 leading-relaxed text-slate-700">{post.body}</p>

      <h2 className="mb-3 font-semibold">Комментарии ({comments.length})</h2>
      <ul className="space-y-3">
        {comments.map((comment) => (
          <li
            key={comment.id}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="text-sm font-medium">{comment.name}</div>
            <div className="mb-2 text-xs text-slate-500">{comment.email}</div>
            <p className="text-sm text-slate-700">{comment.body}</p>
          </li>
        ))}
      </ul>
    </article>
  );
});

PostDetails.displayName = "PostDetails";
