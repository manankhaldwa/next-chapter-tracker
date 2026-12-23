# Next Chapter

Next Chapter is a static study planner with an editable weekly plan, a learning roadmap, a manual job tracker and weekly check-ins. The starter plan shows four weeks at five hours per week. New browser profiles start with no completed tasks, job records or check-ins.

The site uses plain HTML, CSS and JavaScript. Serve this folder over HTTPS, or over localhost for development. To use GitHub Pages, place these files at the root of a Pages publishing source. Leave the relative asset links and `icons/` folder intact so project subpaths work. The app needs no build step or server-side code. A public site exposes its source, icons, documentation and starter curriculum. Use fictional records when demonstrating the app.

On Android Chrome, open the HTTPS site, then use the browser’s install option if offered. Open the site online once to let the service worker cache the app shell. Verify an offline launch before relying on it. Cached files and progress depend on browser storage and can be cleared or evicted.

Use **Backup & settings → Export JSON backup** to download progress. Copy the file yourself, then use **Restore from a JSON backup** in the destination browser. Restore validates the file and asks for confirmation before replacing the entire destination dataset. Export both copies first if both devices have changes. Backup files can contain readable personal information. Keep them outside the site and its repository. The app does not sync between devices.
