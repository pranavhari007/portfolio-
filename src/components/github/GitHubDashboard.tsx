import { useEffect, useState } from 'react';
import { ArrowUpRight, GitBranch, Github, RefreshCw, Star } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { PORTFOLIO_PROFILE, PROJECTS } from '@/constants/portfolioData';

interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

interface GitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
}

export function GitHubDashboard() {
  const username = PORTFOLIO_PROFILE.contact.githubUsername;
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchGitHubData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [userRes, reposRes, eventsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`),
        fetch(`https://api.github.com/users/${username}/events/public?per_page=30`),
      ]);

      if (!userRes.ok) {
        throw new Error(`GitHub API returned ${userRes.status}`);
      }

      const userData = (await userRes.json()) as GitHubUser;
      setUser(userData);

      if (reposRes.ok) {
        const reposData = (await reposRes.json()) as GitHubRepo[];
        setRepos(Array.isArray(reposData) ? reposData : []);
      }

      if (eventsRes.ok) {
        const eventsData = (await eventsRes.json()) as GitHubEvent[];
        setEvents(Array.isArray(eventsData) ? eventsData : []);
      }
    } catch {
      setError('Live GitHub API data is currently unavailable or rate-limited.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchGitHubData();
  }, []);

  const confirmedRepoProjects = PROJECTS.filter((p) => Boolean(p.githubUrl));

  return (
    <section
      id="github"
      className="relative w-full border-t border-theme-subtle bg-theme-primary px-5 py-24 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader
          index="06"
          eyebrow="Open Source"
          title="GITHUB"
          highlight="ACTIVITY"
          subtitle="Live public profile, repositories, and recent activity fetched from GitHub when available."
        />

        {/* Profile Banner */}
        <div className="border border-theme-subtle bg-theme-secondary p-6 sm:p-8 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="flex items-center gap-4">
              {user?.avatar_url ? (
                <img
                  src={user.avatar_url}
                  alt={`${username} GitHub avatar`}
                  className="h-14 w-14 rounded-full border border-theme-subtle object-cover grayscale"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-theme-subtle bg-theme-primary">
                  <Github className="h-6 w-6 text-[#FF6B35]" />
                </div>
              )}

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-xl font-bold text-theme-primary">
                    {user?.name || PORTFOLIO_PROFILE.name}
                  </h3>
                  <span className="font-mono-code text-xs text-[#FF6B35]">
                    @{username}
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-theme-muted">
                  {user?.bio || 'Frontend & Full Stack Developer'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {user && (
                <div className="flex items-center gap-5 border-r border-theme-subtle pr-5 font-mono-code text-xs">
                  <div>
                    <span className="block text-[10px] uppercase text-theme-muted">
                      Repos
                    </span>
                    <span className="text-theme-primary font-semibold">
                      {user.public_repos}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-theme-muted">
                      Followers
                    </span>
                    <span className="text-theme-primary font-semibold">
                      {user.followers}
                    </span>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => void fetchGitHubData()}
                disabled={loading}
                aria-label="Refresh GitHub data"
                className="inline-flex items-center gap-2 border border-theme-subtle px-3.5 py-2 font-mono-code text-[11px] uppercase tracking-wider text-theme-muted transition-colors hover:border-[#FF6B35] hover:text-[#FF6B35] disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>

              <a
                href={PORTFOLIO_PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#F5F5F5] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#080808] transition-colors hover:bg-[#FF6B35]"
              >
                <span>View Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {error && (
            <p className="mt-5 border-l-2 border-[#FF6B35] pl-3 font-mono-code text-xs text-theme-muted">
              {error} Showing confirmed project repositories below.
            </p>
          )}
        </div>

        {/* Repositories Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-36 animate-pulse border border-theme-subtle bg-theme-secondary"
              />
            ))}
          </div>
        ) : repos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border border-theme-subtle bg-theme-secondary p-5 transition-colors hover:border-[#FF6B35]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-base font-semibold text-theme-primary group-hover:text-[#FF6B35] transition-colors truncate">
                      {repo.name}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-theme-muted group-hover:text-[#FF6B35]" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-theme-muted line-clamp-2">
                    {repo.description || 'Public GitHub repository'}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-theme-subtle pt-3 font-mono-code text-[11px] text-theme-muted">
                  <span>{repo.language || 'Code'}</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3 text-[#FF6B35]" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitBranch className="h-3 w-3" />
                      {repo.forks_count}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          /* Graceful fallback using confirmed project repositories only */
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {confirmedRepoProjects.map((project) => (
              <a
                key={project.id}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border border-theme-subtle bg-theme-secondary p-5 transition-colors hover:border-[#FF6B35]/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-base font-semibold text-theme-primary group-hover:text-[#FF6B35]">
                      {project.title}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-theme-muted group-hover:text-[#FF6B35]" />
                  </div>
                  <p className="mt-2 text-xs text-theme-muted">{project.description}</p>
                </div>
                <span className="mt-4 font-mono-code text-[11px] text-[#FF6B35]">
                  {project.githubUrl}
                </span>
              </a>
            ))}
          </div>
        )}

        {/* Recent Public Activity (only rendered if real API events exist) */}
        {events.length > 0 && (
          <div className="mt-8 border border-theme-subtle bg-theme-secondary p-5 sm:p-6">
            <h4 className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-theme-muted mb-4">
              Recent Public Events
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {events.slice(0, 6).map((ev) => (
                <div
                  key={ev.id}
                  className="border border-theme-subtle bg-theme-primary px-3.5 py-2.5 font-mono-code text-[11px]"
                >
                  <span className="text-[#FF6B35]">{ev.type.replace('Event', '')}</span>
                  <p className="mt-1 text-theme-primary truncate">{ev.repo.name}</p>
                  <span className="text-[10px] text-theme-muted">
                    {new Date(ev.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
