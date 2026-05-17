import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-4 sm:px-6 pt-24 pb-20 mx-auto max-w-xl text-center">
      <p className="text-6xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight">页面未找到</h1>
      <p className="mt-2 text-muted">你访问的页面不存在或已被移除。</p>
      <Link
        href="/"
        className="inline-flex items-center mt-8 px-5 py-2.5 rounded-full bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors"
      >
        返回首页
      </Link>
    </div>
  );
}
