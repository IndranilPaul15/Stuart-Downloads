const releasePath = "https://github.com/IndranilPaul15/Stuart-Downloads/releases";
const tag = "v3.0.4";

async function showAvailableDownloads() {
  const response = await fetch(
    "https://api.github.com/repos/IndranilPaul15/Stuart-Downloads/releases/tags/" + tag,
    { signal: AbortSignal.timeout(6000) },
  );
  if (!response.ok) return;
  const release = await response.json();
  if (release.draft || release.tag_name !== tag || !Array.isArray(release.assets)) return;

  document.querySelector("#release-page").href = releasePath + "/tag/" + tag;
  for (const link of document.querySelectorAll("[data-asset]")) {
    const name = link.dataset.asset;
    const expectedUrl = releasePath + "/download/" + tag + "/" + name;
    const published = release.assets.some(
      (asset) => asset.name === name && asset.state === "uploaded" &&
        asset.size > 0 && asset.browser_download_url === expectedUrl,
    );
    if (!published) continue;
    link.href = expectedUrl;
    link.hidden = false;
    link.parentElement.querySelector("[data-pending]").hidden = true;
  }
}

showAvailableDownloads().catch(() => {});
