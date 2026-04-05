import { useState, useEffect } from 'react';

export function useLoadPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/posts/posts.json')
      .then(res => res.json())
      .then(data => {
        data.sort((a, b) => new Date(b.date) - new Date(a.date));
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return { posts, loading };
}

export function useLoadPost(filename) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`/posts/${filename}`)
      .then(res => {
        if (!res.ok) throw new Error('Post not found');
        return res.text();
      })
      .then(text => {
        setPost(parsePost(text, filename));
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [filename]);

  return { post, loading, error };
}

function parsePost(markdown, filename) {
  const frontMatterMatch = markdown.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!frontMatterMatch) {
    return { title: filename, content: markdown, date: '', tags: [], summary: '', filename };
  }

  const frontMatter = frontMatterMatch[1];
  const content = frontMatterMatch[2];

  const title = frontMatter.match(/title:\s*"?([^"\n]+)"?/)?.[1] || filename;
  const date = frontMatter.match(/date:\s*"?([^"\n]+)"?/)?.[1] || '';
  const summary = frontMatter.match(/summary:\s*"?([^"\n]+)"?/)?.[1] || '';
  const tagsMatch = frontMatter.match(/tags:\s*\[([^\]]*)\]/);
  const tags = tagsMatch ? tagsMatch[1].split(',').map(t => t.trim().replace(/"/g, '')) : [];

  return { title, content, date, tags, summary, filename };
}
