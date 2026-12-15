# Shell Tweaks for GNOME

A personal collection of independent, open-source GNOME Shell extensions with a one-line installer, hosted on GitHub Pages. Not affiliated with the GNOME Project.

## What's included

| Extension | Description | Repo |
| --- | --- | --- |
| **Panel Tint** | Tints the top bar with the colour of the maximized window below it and flips text contrast | [`panel-tint`](https://github.com/matheus-inacio/panel-tint) |
| **Alt+Tab List** | Replaces the Alt+Tab grid with a vertical list of icons and window titles | [`alt-tab-list-extension`](https://github.com/matheus-inacio/alt-tab-list-extension) |
| **Launch or Focus** | Global shortcuts to focus an app window or launch it if none is open | [`launch-or-focus`](https://github.com/matheus-inacio/launch-or-focus) |
| **Arch Up To Date** | Native GNOME 51 update indicator and updater for Pacman, AUR, Flatpak, and AppImages | [`arch-up-to-date`](https://github.com/matheus-inacio/arch-up-to-date) |
| **TopTitle** | Displays the focused window's icon and title in the GNOME top bar | [`TopTitleExtension`](https://github.com/matheus-inacio/TopTitleExtension) |
| **Rounded Windows Lite** | Lightweight squircle-style rounded corners for windows | [`rounded-windows-lite`](https://github.com/matheus-inacio/rounded-windows-lite) |

## Quick install

Install one or more extensions directly from a terminal:

```bash
curl -fsSL https://matheus-inacio.github.io/gnome-extensions/install.sh | bash -s -- panel-tint launch-or-focus
```

Or list all available extension IDs:

```bash
curl -fsSL https://matheus-inacio.github.io/gnome-extensions/install.sh | bash -s -- --list
```

`install.sh` downloads the latest release `.zip` when a repository publishes one (or the default branch archive otherwise), installs it into `~/.local/share/gnome-shell/extensions`, compiles GSettings schemas if present, and enables the extension. On Wayland, log out and back in for GNOME Shell to load newly installed extensions.

## Local preview

Serve the directory with any static HTTP server:

```bash
python3 -m http.server 8642 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8642/`.

## Adding or updating extensions

1. Edit [`data.js`](data.js) to add, remove, or reorder entries in `window.EXTENSIONS`.
2. Update the `REGISTRY` block in [`install.sh`](install.sh) so the CLI installer matches.
3. Drop any preview screenshots into `assets/` and reference them via `image` in `data.js`.
