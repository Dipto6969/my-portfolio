export interface GitHubRepo {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    topics: string[];
    updated_at: string;
    fork: boolean;
}

const GITHUB_USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "mohtasim-dipto";

export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
    try {
        const url = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&order=desc&per_page=50`;
        console.log(`[GitHub] Fetching repos from: ${url}`);

        const response = await fetch(url, {
            headers: process.env.GITHUB_TOKEN ? {
                Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
                Accept: "application/vnd.github.v3+json",
            } : {
                Accept: "application/vnd.github.v3+json",
            },
            next: { revalidate: 3600 }, // Cache for 1 hour
        });

        console.log(`[GitHub] Response status: ${response.status}`);

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`[GitHub] Error response: ${errorText}`);
            throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
        }

        const repos: GitHubRepo[] = await response.json();
        console.log(`[GitHub] Fetched ${repos.length} total repos`);
        
        // Filter out forks and return top repos
        const filteredRepos = repos.filter(repo => !repo.fork).slice(0, 9);
        console.log(`[GitHub] Returning ${filteredRepos.length} repos after filtering forks`);
        
        return filteredRepos;
    } catch (error) {
        console.error("[GitHub] Failed to fetch repos:", error);
        return [];
    }
}

export function formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
    });
}

export function getLanguageColor(language: string | null): string {
    const colors: { [key: string]: string } = {
        TypeScript: "#3178c6",
        JavaScript: "#f1e05a",
        Python: "#3572A5",
        "C#": "#239120",
        Java: "#b07219",
        Go: "#00ADD8",
        Rust: "#CE422B",
        "React Native": "#61dafb",
        Vue: "#2c3e50",
        HTML: "#e34c26",
    };
    return colors[language || ""] || "#888888";
}
