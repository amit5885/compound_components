import "./App.css";
import { PostCard } from "./components/PostCard";

function App() {
  return (
    <>
      <PostCard
        post={{
          id: 1,
          title: "Hello World",
          content: "lorem ipsum dolor sit amet consectetur adipiscing elit",
          user: {
            id: 1,
            name: "John Doe",
          },
        }}
      >
        <PostCard.Title />
        <PostCard.Content />
        <PostCard.User />
        <PostCard.Button />
      </PostCard>
    </>
  );
}

export default App;
