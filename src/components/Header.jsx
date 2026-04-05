import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white/80 backdrop-blur sticky top-0 z-50">
      <nav className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="text-lg font-bold text-gray-900 hover:text-primary transition-colors">
          我的博客
        </Link>
        <div className="flex gap-6 text-sm text-gray-600">
          <Link to="/" className="hover:text-primary transition-colors">首页</Link>
          <Link to="/about" className="hover:text-primary transition-colors">关于</Link>
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}
