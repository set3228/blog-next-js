import { posts } from '@/app/lib/placeholder-data';
import Post from '@/app/ui/components/posts/Post';
import { testConnection } from '@/app/lib/dataBase';

export default async function Page() {
  const result = await testConnection();

  return (
    <>
      {result && <p>Database connected successfully.</p>}
      <h1>Posts</h1>
      {posts.map((post) => <Post key={post.id} {...post} />)}
    </>)
}