import { SITE_URL } from "@/utils/constants";
import { handleMcp, McpReply, rpcError } from "@/utils/mcp/protocol";

const MAX_BODY = 16 * 1024;

/**
 * Site ve MCP, API'ye aynı sunucu IP'sinden gider ve API'nin dakikada 1200 istek sınırını paylaşır.
 * MCP trafiği deprem anında siteyi aç bırakmasın diye toplamı burada sınırlıyoruz (bir çağrı en çok 2 API isteği).
 */
const MAX_PER_MINUTE = 200;
let windowStart = 0;
let count = 0;

const overLimit = () => {
  const now = Date.now();
  if (now - windowStart >= 60000) {
    windowStart = now;
    count = 0;
  }
  return ++count > MAX_PER_MINUTE;
};

const send = ({ status, body }: McpReply, headers: Record<string, string> = {}) =>
  new Response(body ? JSON.stringify(body) : null, {
    status,
    headers: {
      ...(body ? { "Content-Type": "application/json; charset=utf-8" } : {}),
      "Cache-Control": "no-store",
      ...headers,
    },
  });

export async function POST(request: Request) {
  // Şartname gereği: tarayıcıdan yalnızca kendi sitemiz çağırabilir; asistanlar Origin göndermez.
  const origin = request.headers.get("origin");
  if (origin && origin !== SITE_URL) return send(rpcError(403, null, -32600, "Origin not allowed"));

  if (overLimit()) return send(rpcError(429, null, -32603, "Too many requests"), { "Retry-After": "60" });

  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) {
    return send(rpcError(413, null, -32600, "Request too large"));
  }
  const text = await request.text();
  if (text.length > MAX_BODY) return send(rpcError(413, null, -32600, "Request too large"));

  let message: unknown;
  try {
    message = JSON.parse(text);
  } catch {
    return send(rpcError(400, null, -32700, "Parse error"));
  }
  return send(await handleMcp(message, request.headers));
}

// Oturum ve sunucudan başlayan akış yok; GET/DELETE için Next.js kendiliğinden 405 döner.
