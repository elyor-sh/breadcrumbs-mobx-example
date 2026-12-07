import { PostProvider } from "@/posts/provider";
import { PostDetails } from "@/posts/ui/details";

export const PostPage = () => {
  return (
    <PostProvider>
      <PostDetails />
    </PostProvider>
  );
};
