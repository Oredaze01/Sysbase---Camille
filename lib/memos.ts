import fs from "node:fs";
import path from "node:path";

/** Racine des fiches de révision. */
const MEMOS_DIR = path.join(process.cwd(), "content/memos");

/** Type de fiche, déduit de la lettre finale du code. */
export type MemoType = "C" | "S" | "P" | "D";

/** Libellés et couleurs (classes Tailwind) par type. */
export const MEMO_TYPES: Record<MemoType, { label: string; badge: string }> = {
  C: { label: "Concept", badge: "bg-violet-500/15 text-violet-300" },
  S: { label: "Syntaxe", badge: "bg-sky-500/15 text-sky-300" },
  P: { label: "Procédure", badge: "bg-emerald-500/15 text-emerald-300" },
  D: { label: "Diagnostic", badge: "bg-amber-500/15 text-amber-300" },
};

/** Un domaine de fiches (préfixe de code + nom affiché + slug de dossier). */
export interface MemoDomain {
  prefix: string;
  slug: string;
  name: string;
}

/** Domaines, dans l'ordre de l'inventaire. */
export const MEMO_DOMAINS: MemoDomain[] = [
  { prefix: "RES", slug: "reseau-ip", name: "Réseau IP" },
  { prefix: "SEC", slug: "securite-des-acces", name: "Sécurité des accès" },
  { prefix: "LIN", slug: "linux", name: "Linux" },
  { prefix: "WIN", slug: "windows-active-directory", name: "Windows / Active Directory" },
  { prefix: "SUP", slug: "support-exploitation", name: "Support / exploitation" },
  { prefix: "SAV", slug: "sauvegarde", name: "Sauvegarde" },
  { prefix: "DEP", slug: "deploiement-des-postes", name: "Déploiement des postes" },
  { prefix: "VIRT", slug: "virtualisation", name: "Virtualisation" },
  { prefix: "SCR", slug: "scripting", name: "Scripting" },
  { prefix: "MSG", slug: "messagerie", name: "Messagerie" },
  { prefix: "TEL", slug: "telephonie-toip", name: "Téléphonie / ToIP" },
];

const DOMAIN_BY_PREFIX = new Map(MEMO_DOMAINS.map((d) => [d.prefix, d]));
const DOMAIN_ORDER = new Map(MEMO_DOMAINS.map((d, i) => [d.prefix, i]));

/** Métadonnées d'une fiche (sans le corps). */
export interface MemoMeta {
  code: string;
  slug: string;
  prefix: string;
  num: number;
  type: MemoType;
  title: string;
  domain: MemoDomain;
  href: string;
  isCheatsheet: boolean;
}

/** Fiche complète : métadonnées + corps markdown (sans H1 ni ligne de méta). */
export interface Memo extends MemoMeta {
  body: string;
}

const FILE_RE = /^([A-Z]+)-(\d+)-([CSPD])\.md$/;

/** Vrai si la ligne est la ligne de méta « **Domaine · Type · ☐ ☐ ☐** ». */
function isMetaLine(line: string): boolean {
  const t = line.trim();
  return t.startsWith("**") && t.includes("☐");
}

/** Parse un fichier de fiche en métadonnées + corps nettoyé. */
function parseMemo(filePath: string, fileName: string): Memo | null {
  const match = FILE_RE.exec(fileName);
  if (!match) return null;
  const prefix = match[1]!;
  const numStr = match[2]!;
  const typeLetter = match[3]! as MemoType;
  const domain = DOMAIN_BY_PREFIX.get(prefix);
  if (!domain) return null;

  const code = `${prefix}-${numStr}-${typeLetter}`;
  const raw = fs.readFileSync(filePath, "utf8");
  const lines = raw.split(/\r?\n/);

  // Titre : première ligne « # CODE · Titre » → partie après le « · ».
  const h1 = (lines[0] ?? "").replace(/^#\s*/, "");
  const dot = h1.indexOf("·");
  const title = (dot >= 0 ? h1.slice(dot + 1) : h1).trim();

  // Corps : on retire le H1, puis la ligne de méta si présente.
  const body = lines
    .slice(1)
    .filter((line, i) => !(i < 3 && isMetaLine(line)))
    .join("\n")
    .trim();

  return {
    code,
    slug: code.toLowerCase(),
    prefix,
    num: Number.parseInt(numStr, 10),
    type: typeLetter,
    title,
    domain,
    href: `/memos/${code.toLowerCase()}`,
    isCheatsheet: /cheatsheet/i.test(title),
    body,
  };
}

/** Toutes les fiches, triées par domaine (ordre inventaire) puis par numéro. */
function readAllMemos(): Memo[] {
  if (!fs.existsSync(MEMOS_DIR)) return [];
  const memos: Memo[] = [];
  for (const entry of fs.readdirSync(MEMOS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const dir = path.join(MEMOS_DIR, entry.name);
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".md") || file === "README.md") continue;
      const memo = parseMemo(path.join(dir, file), file);
      if (memo) memos.push(memo);
    }
  }
  return memos.sort(
    (a, b) =>
      (DOMAIN_ORDER.get(a.prefix)! - DOMAIN_ORDER.get(b.prefix)!) ||
      a.num - b.num,
  );
}

/** Métadonnées de toutes les fiches. */
export function getAllMemos(): MemoMeta[] {
  return readAllMemos().map(({ body: _body, ...meta }) => meta);
}

/** Fiches regroupées par domaine (domaines vides exclus), dans l'ordre. */
export function getMemosByDomain(): { domain: MemoDomain; memos: MemoMeta[] }[] {
  const all = getAllMemos();
  return MEMO_DOMAINS.map((domain) => ({
    domain,
    memos: all.filter((m) => m.prefix === domain.prefix),
  })).filter((group) => group.memos.length > 0);
}

/** Une fiche complète par slug, ou `null`. */
export function getMemo(slug: string): Memo | null {
  return readAllMemos().find((m) => m.slug === slug) ?? null;
}
