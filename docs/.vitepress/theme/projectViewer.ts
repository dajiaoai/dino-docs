export type ViewerMode = 'presentation' | 'editor';

export function parseViewerMode(value: string | null): ViewerMode {
  return value === 'editor' ? 'editor' : 'presentation';
}

export function validateProjectUrl(value: string): string {
  let url: URL;
  try { url = new URL(value.trim()); }
  catch { throw new Error('请输入完整的 HTTP 或 HTTPS 工程地址。'); }
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
    throw new Error('工程地址仅支持不含账号密码的 HTTP 或 HTTPS 链接。');
  }
  return url.href;
}

export function buildViewerUrl(pageUrl: string, projectUrl: string, mode: ViewerMode): string {
  const url = new URL(pageUrl);
  url.pathname = url.pathname.replace(/\/viewer\.html$/, '/viewer');
  if (projectUrl) url.searchParams.set('url', validateProjectUrl(projectUrl));
  else url.searchParams.delete('url');
  url.searchParams.set('mode', mode);
  return url.href;
}

export function decodeProject(text: string): { content: unknown } {
  try { return { content: JSON.parse(text.replace(/^\uFEFF/, '')) }; }
  catch (cause) {
    if (!(cause instanceof SyntaxError)) throw cause;
    return { content: text };
  }
}
