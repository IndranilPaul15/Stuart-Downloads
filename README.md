# STUART download site

The site is static and has no dependencies or build step. From the project root, run `python -m http.server 8080 --bind 127.0.0.1 --directory public` and open `http://127.0.0.1:8080`.

Vercel serves `public/` directly using the checked-in configuration. Publish the two Windows assets to the public [v3.0.4 release](https://github.com/IndranilPaul15/Stuart-Downloads/releases/tag/v3.0.4) before making the site public. The page links to the exact names `STUART-Setup.exe` and `STUART-3.0.4-windows-x64.zip`. When a native Linux x86_64 asset is verified and published, update the Linux preview card in `public/index.html` with its exact release URL.

The design uses the desktop app’s STUART mark and OFL-licensed Space Grotesk font. The hero artwork is a synthetic illustration of the double-click gesture. The site assets contain no camera captures or user recordings.
