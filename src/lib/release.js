// Fetches the latest GitHub release for S.O.K at build time so the download
// URLs, version and file sizes stay in sync with the published release.
// Falls back to known-good values if the API is unreachable during the build.

const REPO = 'opalehq/S.O.K';
// A token, when the build has one, lifts the limit of 60 calls an hour.
const TOKEN = process.env.GITHUB_TOKEN;
const HEADERS = { Accept: 'application/vnd.github+json', ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) };

const FALLBACK = {
  version: '1.6.1',
  windows: {
    url: 'https://github.com/opalehq/S.O.K/releases/download/v1.6.1/SOK_Setup_v1.6.1.exe',
    size: '34 MB',
  },
  macos: {
    url: 'https://github.com/opalehq/S.O.K/releases/download/v1.6.1/SOK_macOS_v1.6.1.dmg',
    size: '54 MB',
  },
  linux: {
    x86_64: {
      url: 'https://github.com/opalehq/S.O.K/releases/download/v1.6.1/SOK_Linux_v1.6.1_x86_64.AppImage',
      size: '72 MB',
    },
    aarch64: {
      url: 'https://github.com/opalehq/S.O.K/releases/download/v1.6.1/SOK_Linux_v1.6.1_aarch64.AppImage',
      size: '68 MB',
    },
  },
};

function formatSize(bytes) {
  return `${Math.round(bytes / 1024 / 1024)} MB`;
}

// Picks the installer for each platform by the end of its file name.
// A platform without an installer in the release is null. Linux has one
// AppImage per processor (SOK_Linux_vX.Y.Z_x86_64.AppImage, ..._aarch64.AppImage).
function platformAssets(assets = []) {
  const pick = (suffix) => {
    const asset = assets.find((a) => a.name.endsWith(suffix));
    return asset ? { url: asset.browser_download_url, size: formatSize(asset.size) } : null;
  };
  const x86_64 = pick('_x86_64.AppImage');
  const aarch64 = pick('_aarch64.AppImage');
  return {
    windows: pick('.exe'),
    macos: pick('.dmg'),
    linux: x86_64 || aarch64 ? { x86_64, aarch64 } : null,
  };
}

// Asked once per build: every page shows the download links in its header.
let latest;
export function getLatestRelease() {
  latest ??= loadLatestRelease();
  return latest;
}

async function loadLatestRelease() {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: HEADERS,
    });
    if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);

    const data = await res.json();
    const { windows, macos, linux } = platformAssets(data.assets);
    if (!windows) throw new Error('No .exe asset found in latest release');

    return {
      version: data.tag_name.replace(/^v/, ''),
      windows,
      macos,
      linux,
    };
  } catch (err) {
    console.warn(`[release] Falling back to defaults: ${err.message}`);
    return FALLBACK;
  }
}

// Fetches every published release so the archive page can list past versions.
// Drafts and pre-releases are kept out; returns [] if the API is unreachable.
let every;
export function getAllReleases() {
  every ??= loadAllReleases();
  return every;
}

async function loadAllReleases() {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`, {
      headers: HEADERS,
    });
    if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);

    const data = await res.json();

    return data
      .filter((r) => !r.draft && !r.prerelease)
      .map((r) => ({
        version: r.tag_name.replace(/^v/, ''),
        tag: r.tag_name,
        date: r.published_at,
        notesUrl: r.html_url,
        ...platformAssets(r.assets),
      }));
  } catch (err) {
    console.warn(`[release] Could not load release history: ${err.message}`);
    return [];
  }
}
