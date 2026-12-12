# Pill Reminder website

A static landing page for the iPhone app. The page includes an interactive example of logging a dose. The example resets on reload and stores no data.

## Preview locally

Open `docs/index.html` directly, or run this command from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open http://127.0.0.1:8000/.

## Publish on GitHub Pages

1. Upload this project to the GitHub repository.
2. In **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/docs**, then save.
3. Open the published URL shown in **Settings → Pages** after the build completes.

The page has no build step. Asset paths are relative, and `.nojekyll` tells Pages to serve the files directly.
