export type Lang = 'en' | 'ru';
export const product = 'https://github.com/develop-mdv/MayPlane';
export const main = product + "/blob/main/";
export const demoDoc = main + 'docs/demo.md';
export const discussion = product + '/discussions';
export const languages: Lang[] = ['en','ru'];
const prefix = import.meta.env.BASE_URL.replace(/\/$/, '');
export const asset = (file:string) => prefix + '/' + file.replace(/^\//,'');
export const link = (lang:Lang, slug='') => asset([lang === 'ru' ? 'ru' : '', slug.replace(/^\/|\/$/g,'')].filter(Boolean).join('/') + (lang === 'ru' || slug ? '/' : ''));
export const pick = <T>(lang:Lang,en:T,ru:T) => lang === 'ru' ? ru : en;
const api = 'https://api.github.com/repos/develop-mdv/MayPlane';
async function githubData(path = ''): Promise<Record<string, unknown> | null> {
  try {
    const response = await fetch(api + path, {
      headers: {Accept:'application/vnd.github+json', ...(process.env.GH_READ_TOKEN ? {Authorization:'Bearer ' + process.env.GH_READ_TOKEN} : {})},
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) return null;
    const value: unknown = await response.json();
    return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
  } catch { return null; }
}
export async function starCount() {
  const n = (await githubData())?.stargazers_count;
  return typeof n === 'number' && Number.isInteger(n) && n >= 0 ? n : null;
}
async function publishedRelease() {
  const value = await githubData('/releases/latest');
  const tag = value?.tag_name, date = value?.published_at;
  if (typeof tag !== 'string' || !/^[a-zA-Z0-9._-]+$/.test(tag) ||
      typeof date !== 'string' || Number.isNaN(Date.parse(date))) return null;
  return {tag, date, url: product + '/releases/tag/' + encodeURIComponent(tag)};
}
// v0.3.0 was verified as a published stable release on 29 Dec 2026.
export const release030 = {tag:'v0.3.0', date:'2026-12-29T16:12:53Z', url:product+'/releases/tag/v0.3.0'};
const [starValue, remoteRelease] = await Promise.all([starCount(), publishedRelease()]);
export const stars = starValue;
const versionParts = (tag:string) => /^v(\d+)\.(\d+)\.(\d+)$/.exec(tag)?.slice(1).map(Number);
const newer = (tag:string) => {
  const parts=versionParts(tag), floor=versionParts(release030.tag)!;
  if (!parts) return false;
  const i=parts.findIndex((v,j)=>v!==floor[j]);
  return i>=0 && parts[i]>floor[i];
};
export const latestRelease = remoteRelease && newer(remoteRelease.tag) ? remoteRelease : release030;
export const stable = latestRelease.tag;
export const ref = product + '/blob/' + stable + '/';
export const source = `git clone --branch ${stable} --depth 1 ${product}.git
cd MayPlane
npm ci --include=dev
npm run runner:setup
npm run build
npm start`;
export const install = `git clone --branch ${stable} --depth 1 ${product}.git
cd MayPlane
bash scripts/install.sh --mode local --plan
sudo bash scripts/install.sh`;
export const mainInstall = `( installer=$(mktemp) && trap 'rm -f -- "$installer"' EXIT && curl -fsSL https://raw.githubusercontent.com/develop-mdv/MayPlane/main/scripts/install.sh -o "$installer" && sudo bash "$installer" )`;
