import { Link } from 'react-router-dom';
import PostList from '../components/PostList';
import { useLoadPosts } from '../utils/posts';

export default function Home() {
  const { posts, loading } = useLoadPosts();

  return (
    <div>
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">欢迎来到我的博客</h1>
        <p className="text-gray-600 max-w-lg mx-auto">
          这里记录我的学习与技术分享，希望能对你有所帮助。
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">最新文章</h2>
        <PostList posts={posts} loading={loading} />
      </section>
    </div>
  );
}
