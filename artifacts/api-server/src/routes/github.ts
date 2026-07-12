import { Router } from "express";
import { logger } from "../lib/logger";

const githubRouter = Router();

githubRouter.get("/github/stats", async (_req, res) => {
  try {
    const username = "shiivam0205";
    const headers: Record<string, string> = { "User-Agent": "portfolio-app" };

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, { headers }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      res.status(502).json({ error: "GitHub API error" });
      return;
    }

    const user = await userRes.json() as Record<string, unknown>;
    const repos = await reposRes.json() as Array<Record<string, unknown>>;

    const totalStars = repos.reduce((sum, r) => sum + ((r.stargazers_count as number) ?? 0), 0);
    const topRepos = repos
      .sort((a, b) => ((b.stargazers_count as number) ?? 0) - ((a.stargazers_count as number) ?? 0))
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description,
        stars: r.stargazers_count,
        forks: r.forks_count,
        language: r.language,
        url: r.html_url,
        updatedAt: r.updated_at,
      }));

    res.json({
      username: user.login,
      name: user.name,
      avatar: user.avatar_url,
      bio: user.bio,
      followers: user.followers,
      following: user.following,
      publicRepos: user.public_repos,
      totalStars,
      topRepos,
    });
  } catch (err) {
    logger.error(err, "Failed to fetch GitHub stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default githubRouter;
