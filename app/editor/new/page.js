import PostEditor from "@/components/shared/editor/PostEditor";

export const metadata = {
  title: "New Post",
  description: "Create and publish a new story on StoryHub.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NewPostPage() {
  return (
    <div className="min-h-screen bg-[#FFFDF9]">
      <PostEditor initialPost={null} />
    </div>
  );
}
