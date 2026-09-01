import { PAGE_SIZE_DASHBOARD, PAGE_SIZE_FRONT } from "./constants";

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ListParams {
  page: number;
  pageSize: number;
  skip: number;
  q: string;
  tipo?: string;
  operacion?: string;
  estado?: string;
  all: boolean;
}

type ParamValue = string | string[] | undefined;
type ParamSource = URLSearchParams | Record<string, ParamValue>;

function getParam(source: ParamSource, key: string): string | undefined {
  if (source instanceof URLSearchParams) {
    return source.get(key) ?? undefined;
  }
  const value = source[key];
  if (Array.isArray(value)) return value[0];
  return value;
}

export function parsePage(value: string | undefined | null): number {
  const n = parseInt(value || "1", 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

export function sanitizeQuery(value: string | undefined | null): string {
  return (value || "").trim().slice(0, 100);
}

export function parseListParams(
  source: ParamSource,
  defaultPageSize: number = PAGE_SIZE_FRONT
): ListParams {
  const page = parsePage(getParam(source, "page"));
  const rawSize = parseInt(getParam(source, "pageSize") || String(defaultPageSize), 10);
  const pageSize = Number.isFinite(rawSize)
    ? Math.min(48, Math.max(1, rawSize))
    : defaultPageSize;
  const q = sanitizeQuery(getParam(source, "q"));
  const tipo = getParam(source, "tipo") || undefined;
  const operacion = getParam(source, "operacion") || undefined;
  const estado = getParam(source, "estado") || undefined;
  const all = getParam(source, "all") === "true";

  return {
    page,
    pageSize,
    skip: (page - 1) * pageSize,
    q,
    tipo,
    operacion,
    estado,
    all,
  };
}

export function textSearchWhere(q: string) {
  if (!q) return {};
  return {
    OR: [
      { titulo: { contains: q, mode: "insensitive" as const } },
      { descripcion: { contains: q, mode: "insensitive" as const } },
    ],
  };
}

export function paginatedResult<T>(
  items: T[],
  total: number,
  page: number,
  pageSize: number
): PaginatedResult<T> {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return { items, total, page, pageSize, totalPages };
}

export function buildQueryHref(
  basePath: string,
  params: Record<string, string | number | undefined | null>
): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;
    if (key === "page" && Number(value) <= 1) continue;
    search.set(key, String(value));
  }
  const qs = search.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export { PAGE_SIZE_DASHBOARD, PAGE_SIZE_FRONT };
