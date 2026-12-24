import { callTool, hasTool, TOOLS } from "./tools";

/**
 * Salt okunur, oturumsuz MCP sunucusu (https://modelcontextprotocol.io/specification/2026-07-28).
 * Güncel sürüm her istekte _meta ve Mcp-* başlıkları taşır; eski istemciler "initialize" ile başlar.
 * İkisi de aynı adresten, oturum tutulmadan yanıtlanır.
 */
const MODERN = "2026-07-28";
const LEGACY = ["2025-11-25", "2025-06-18", "2025-03-26"];
const META = "io.modelcontextprotocol";
const SERVER_INFO = { name: "deprem-wiki", title: "Deprem Wiki", version: "1.1.0" };
const INSTRUCTIONS =
  "Türkiye ve çevresindeki depremler (kaynak: Kandilli Rasathanesi). Zamanlar Türkiye saatidir (+03:00). " +
  "Bugünün tarihinden emin değilseniz get_daily_summary'yi tarihsiz çağırın; yanıttaki date bugündür. " +
  "Büyüklük ve konum sonradan revize edilebilir. Deprem Wiki resmî bir kurum ya da erken uyarı sistemi değildir; " +
  "hasar ve acil durum bilgisi için AFAD'a yönlendirin. Yanıtta depremin url alanını kaynak gösterin.";
const CACHE = { ttlMs: 3600000, cacheScope: "public" };

type Obj = Record<string, unknown>;
export interface McpReply {
  status: number;
  body?: Obj;
}

const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);

export const rpcError = (status: number, id: unknown, code: number, message: string, data?: Obj): McpReply => ({
  status,
  body: { jsonrpc: "2.0", id: id ?? null, error: { code, message, ...(data ? { data } : {}) } },
});

/** Mcp-Name düz ASCII'ye sığmazsa "=?base64?...?=" biçiminde gelir. */
const decodeHeader = (value: string | null) => {
  const encoded = value?.match(/^=\?base64\?([A-Za-z0-9+/]*={0,2})\?=$/);
  return encoded ? Buffer.from(encoded[1], "base64").toString("utf8") : value;
};

export async function handleMcp(message: unknown, headers: Headers): Promise<McpReply> {
  if (!isObj(message) || message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return rpcError(400, null, -32600, "Invalid Request");
  }
  const { id, method } = message;
  if (id === undefined) return { status: 202 }; // Bildirim
  if (typeof id !== "string" && typeof id !== "number") return rpcError(400, null, -32600, "Invalid Request");
  if (message.params !== undefined && !isObj(message.params)) return rpcError(400, id, -32602, "Invalid params");

  const params: Obj = message.params ?? {};
  const meta: Obj = isObj(params._meta) ? params._meta : {};
  const headerVersion = headers.get("mcp-protocol-version");
  const bodyVersion = meta[`${META}/protocolVersion`];
  const unsupported = (requested: unknown) =>
    rpcError(400, id, -32022, "Unsupported protocol version", { supported: [MODERN, ...LEGACY], requested });

  const legacy =
    method === "initialize" ||
    (bodyVersion === undefined && (headerVersion === null || LEGACY.includes(headerVersion)) && method !== "server/discover");

  if (!legacy) {
    if (headerVersion === null) return rpcError(400, id, -32020, "Header mismatch: MCP-Protocol-Version is required");
    if (bodyVersion === undefined && headerVersion !== MODERN) return unsupported(headerVersion);
    if (typeof bodyVersion !== "string" || !isObj(meta[`${META}/clientCapabilities`])) {
      return rpcError(400, id, -32602, "Invalid params: _meta protocolVersion and clientCapabilities are required");
    }
    if (headerVersion !== bodyVersion) {
      return rpcError(400, id, -32020, "Header mismatch: MCP-Protocol-Version does not match the request body");
    }
    if (bodyVersion !== MODERN) return unsupported(bodyVersion);
    if (headers.get("mcp-method") !== method) {
      return rpcError(400, id, -32020, "Header mismatch: Mcp-Method does not match the request body");
    }
    if (method === "tools/call" && decodeHeader(headers.get("mcp-name")) !== params.name) {
      return rpcError(400, id, -32020, "Header mismatch: Mcp-Name does not match the request body");
    }
  }

  const ok = (result: Obj): McpReply => ({
    status: 200,
    body: {
      jsonrpc: "2.0",
      id,
      result: legacy ? result : { resultType: "complete", ...result, _meta: { [`${META}/serverInfo`]: SERVER_INFO } },
    },
  });

  switch (method) {
    case "initialize": {
      const requested = params.protocolVersion;
      const protocolVersion = typeof requested === "string" && LEGACY.includes(requested) ? requested : LEGACY[0];
      return ok({ protocolVersion, capabilities: { tools: {} }, serverInfo: SERVER_INFO, instructions: INSTRUCTIONS });
    }
    case "server/discover":
      return ok({
        supportedVersions: [MODERN, ...LEGACY],
        capabilities: { tools: {} },
        instructions: INSTRUCTIONS,
        ...CACHE,
      });
    case "tools/list":
      return ok({ tools: TOOLS, ...(legacy ? {} : CACHE) });
    case "tools/call": {
      if (!hasTool(params.name)) return rpcError(legacy ? 200 : 400, id, -32602, "Unknown tool");
      if (params.arguments !== undefined && !isObj(params.arguments)) {
        return rpcError(legacy ? 200 : 400, id, -32602, "Invalid params: arguments must be an object");
      }
      return ok(await callTool(params.name, params.arguments ?? {}));
    }
    case "ping":
      if (legacy) return ok({});
  }
  return rpcError(legacy ? 200 : 404, id, -32601, "Method not found");
}
