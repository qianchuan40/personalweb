import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ReadPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const pdfPath = `/books/${slug.join("/")}`;
  const fileName = slug[slug.length - 1];
  const decodedName = decodeURIComponent(fileName).replace(/\.pdf$/, "");

  // Basic validation
  if (!fileName || !fileName.endsWith(".pdf")) notFound();

  return (
    <div className="flex flex-col h-screen">
      {/* Toolbar */}
      <div className="flex items-center justify-between h-14 px-4 sm:px-6 border-b border-border/40 bg-background shrink-0">
        <div className="flex items-center gap-4">
          <Link
            href="/library"
            className="text-sm text-muted hover:text-accent transition-colors"
          >
            &larr; 返回资料库
          </Link>
          <span className="hidden sm:inline text-sm text-muted">|</span>
          <span className="hidden sm:inline text-sm font-medium truncate max-w-md">
            {decodedName}
          </span>
        </div>

        <a
          href={pdfPath}
          download={fileName}
          className="inline-flex items-center px-4 py-2 rounded-full bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors"
        >
          下载 PDF
        </a>
      </div>

      {/* PDF Viewer */}
      <iframe
        src={pdfPath}
        className="flex-1 w-full border-0"
        title={decodedName}
      />
    </div>
  );
}
