export default function About() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">关于我</h1>

      <div className="prose-custom">
        <p>你好！我是一名开发者，热爱技术分享。</p>

        <p>这个博客是我记录学习过程、分享技术心得的地方。主要关注以下方向：</p>

        <ul>
          <li>前端开发（React, Vue, TypeScript）</li>
          <li>后端开发（Node.js, Go）</li>
          <li>DevOps 与部署</li>
        </ul>

        <p>如果你对我的文章感兴趣，欢迎交流！</p>

        <h2>联系方式</h2>

        <ul>
          <li>GitHub: <a href="https://github.com/" target="_blank" rel="noopener noreferrer">我的 GitHub</a></li>
          <li>邮箱: example@email.com</li>
        </ul>
      </div>
    </div>
  );
}
