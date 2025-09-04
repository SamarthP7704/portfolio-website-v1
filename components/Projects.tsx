import { getStarredOwnedRepos } from "@/lib/github";
import { site } from "@/lib/utils";
export default async function Projects() {
  const token = process.env.GITHUB_TOKEN;
  const repos = await getStarredOwnedRepos(site.githubUsername, token);
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="h2">Projects</h2>
        <p className="subtle mt-2">Showing your repositories with stars (auto-synced from GitHub).</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map(r => (
            <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="card p-5 hover:shadow-md transition">
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold">{r.name}</p>
                <span className="badge">★ {r.stargazers_count}</span>
              </div>
              {r.description && <p className="mt-2 text-sm subtle">{r.description}</p>}
              <div className="mt-3 text-xs subtle flex gap-3">
                {r.language && <span>{r.language}</span>}
                <span>forks: {r.forks_count}</span>
              </div>
            </a>
          ))}
          {repos.length === 0 && (
            <div className="card p-5">
              <p>No starred repositories found. Star your best repos to feature them here.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
