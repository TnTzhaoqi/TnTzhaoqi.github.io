import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useLoadPost } from '../utils/posts';

export default function Post() {
  const { filename } = useParams();
  const { post, loading, error } = useLoadPost(filename);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">文章未找到</h1>
        <Link to="/" className="text-primary hover:text-primary-dark">返回首页</Link>
      </div>
    );
  }

  return (
    <article>
      <Link to="/" className="text-sm text-gray-500 hover:text-primary transition-colors mb-6 inline-block">
        &larr; 返回文章列表
      </Link>

      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">{post.title}</h1>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <time>{post.date}</time>
          {post.tags.length > 0 && (
            <div className="flex gap-2">
              {post.tags.map(tag => (
                <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="prose-custom">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}
