import { createContext, useContext, type PropsWithChildren } from "react";

type postType = {
  id: number;
  title: string;
  content: string;
  user: {
    id: number;
    name: string;
  };
};

type postCardProps = PropsWithChildren & {
  post: postType;
};

type postCardContext = {
  post: postType;
};

const PostCardContext = createContext<postCardContext | undefined>(undefined);

function usePostCardContext() {
  const context = useContext(PostCardContext);
  if (context === undefined) {
    throw new Error(
      "usePostCardContext must be used within a PostCardProvider",
    );
  }
  return context;
}

export const PostCard = ({ post, children }: postCardProps) => {
  return (
    <PostCardContext.Provider value={{ post }}>
      <div className="flex w-[300px] flex-col gap-2 rounded-md">{children}</div>
    </PostCardContext.Provider>
  );
};

PostCard.Title = function PostCardTitle() {
  // const { post } = useContext(PostCardContext);

  const { post } = usePostCardContext();
  return <h2 className="text-lg font-semibold">{post.title}</h2>;
};

PostCard.Content = function PostCardContent() {
  const { post } = usePostCardContext();
  return <p className="">{post.content}</p>;
};

PostCard.User = function PostCardUser() {
  const { post } = usePostCardContext();
  return <p className="text-sm text-neutral-400">By {post.user.name}</p>;
};

PostCard.Button = function PostCardButton() {
  return (
    <div className="flex flex-row gap-2">
      <button>Read More</button>
    </div>
  );
};
