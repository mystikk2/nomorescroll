const DEFAULT_SETTINGS = {
  igBlockReels: true,
  igBlockExplore: true,
  igDmOnly: false,
  ytBlockShorts: true,
  ytHideHome: false,
  scBlockSpotlight: true,
  scBlockStories: false
};

document.addEventListener("DOMContentLoaded", async () => {
  const stored = await browser.storage.local.get(DEFAULT_SETTINGS);
  const current = { ...DEFAULT_SETTINGS, ...stored };

  for (const key of Object.keys(DEFAULT_SETTINGS)) {
    const checkbox = document.getElementById(key);
    if (!checkbox) continue;
    checkbox.checked = Boolean(current[key]);

    checkbox.addEventListener("change", () => {
      browser.storage.local.set({ [key]: checkbox.checked });
    });
  }
});
