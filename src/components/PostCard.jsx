import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <article className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow bg-white">
      <Link to={`/post/${post.file}`}>
        <h2 className="text-xl font-semibold text-gray-900 hover:text-primary transition-colors mb-2">
          {post.title}
        </h2>
      </Link>
      <time className="text-sm text-gray-500">{post.date}</time>
      {post.summary && (
        <p className="text-gray-600 mt-2 text-sm leading-relaxed">{post.summary}</p>
      )}
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {post.tags.map(tag => (
            <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
