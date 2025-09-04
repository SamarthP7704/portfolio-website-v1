export type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
};
export async function getStarredOwnedRepos(username: string, token?: string) {
  const headers: Record<string,string> = { "Accept": "application/vnd.github+json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, { headers, next: { revalidate: 3600 } });
  if (!res.ok) return [];
  const data = await res.json();
  return (data as Repo[]).filter(r => r.stargazers_count >= 1).sort((a,b) => b.stargazers_count - a.stargazers_count);
}
