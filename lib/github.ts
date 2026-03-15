const GITHUB_TOKEN = process.env.GITHUB_TOKEN || "";
const GITHUB_REPO = process.env.GITHUB_REPO || "";
const GITHUB_BRANCH = process.env.GITHUB_BRANCH || "main";
const API_BASE = "https://api.github.com";

interface GitHubFileResponse {
  sha: string;
  content: string;
  encoding: string;
}

async function githubFetch(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE}${endpoint}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: "application/vnd.github.v3+json",
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GitHub API error ${res.status}: ${body}`);
  }
  return res.json();
}

export async function getFileSha(filePath: string): Promise<string | null> {
  try {
    const data: GitHubFileResponse = await githubFetch(
      `/repos/${GITHUB_REPO}/contents/${filePath}?ref=${GITHUB_BRANCH}`
    );
    return data.sha;
  } catch {
    return null;
  }
}

export async function commitFile(
  filePath: string,
  content: string,
  message: string
): Promise<void> {
  const sha = await getFileSha(filePath);
  const encoded = Buffer.from(content).toString("base64");

  await githubFetch(`/repos/${GITHUB_REPO}/contents/${filePath}`, {
    method: "PUT",
    body: JSON.stringify({
      message,
      content: encoded,
      branch: GITHUB_BRANCH,
      ...(sha ? { sha } : {}),
    }),
  });
}

export async function readFileFromGitHub(filePath: string): Promise<string | null> {
  try {
    const data: GitHubFileResponse = await githubFetch(
      `/repos/${GITHUB_REPO}/contents/${filePath}?ref=${GITHUB_BRANCH}`
    );
    return Buffer.from(data.content, "base64").toString("utf-8");
  } catch {
    return null;
  }
}
