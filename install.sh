#!/usr/bin/env bash
# Installer for matheus-inacio's GNOME Shell extensions.
#
#   curl -fsSL https://matheus-inacio.github.io/gnome-extensions/install.sh | bash -s -- <name> [<name> ...]
#   curl -fsSL https://matheus-inacio.github.io/gnome-extensions/install.sh | bash -s -- --list
#
# Uses the latest release zip when a repo publishes one, otherwise the source
# of the default branch. Installs to ~/.local/share/gnome-shell/extensions.
set -euo pipefail

OWNER="matheus-inacio"

# name | repo | uuid | branch | release asset ("-" for none)
REGISTRY="
panel-tint|panel-tint|panel-tint@matheus-inacio.com|main|-
alttab-list|alt-tab-list-extension|alttab-list@matheus-inacio.com|main|alttab-list@matheus-inacio.com.zip
launch-or-focus|launch-or-focus|launch-or-focus@matheus-inacio.com|main|-
arch-up-to-date|arch-up-to-date|arch-up-to-date@matheus-inacio.com|main|-
toptitle|TopTitleExtension|app-title-extension@matheus-inacio.com|main|-
rounded-windows-lite|rounded-windows-lite|rounded-windows-lite@matheus-inacio|main|rounded-windows-lite@matheus-inacio.shell-extension.zip
"

EXT_DIR="${XDG_DATA_HOME:-$HOME/.local/share}/gnome-shell/extensions"
TMPDIRS=()
trap 'rm -rf "${TMPDIRS[@]}"' EXIT

bold=$'\e[1m'; green=$'\e[32m'; yellow=$'\e[33m'; red=$'\e[31m'; reset=$'\e[0m'
[ -t 1 ] || { bold=; green=; yellow=; red=; reset=; }

info() { printf '%s==>%s %s\n' "$bold" "$reset" "$*"; }
ok()   { printf '%s  ✓%s %s\n' "$green" "$reset" "$*"; }
warn() { printf '%s  !%s %s\n' "$yellow" "$reset" "$*"; }
die()  { printf '%serror:%s %s\n' "$red" "$reset" "$*" >&2; exit 1; }

list() {
  echo "Available extensions:"
  echo "$REGISTRY" | while IFS='|' read -r name repo _ _ _; do
    [ -n "$name" ] && printf '  %-22s https://github.com/%s/%s\n' "$name" "$OWNER" "$repo"
  done
}

need() { command -v "$1" >/dev/null 2>&1 || die "'$1' is required but not installed."; }

enable_ext() {
  local uuid="$1"
  if gnome-extensions enable "$uuid" 2>/dev/null; then
    ok "enabled"
    return
  fi
  # GNOME Shell only sees new extensions after a re-login, so mark it enabled
  # in settings; it will start automatically next session.
  local current
  current="$(gsettings get org.gnome.shell enabled-extensions 2>/dev/null || echo '@as []')"
  if [[ "$current" == *"'$uuid'"* ]]; then
    ok "already marked as enabled"
  elif [[ "$current" == "@as []" || "$current" == "[]" ]]; then
    gsettings set org.gnome.shell enabled-extensions "['$uuid']" && ok "marked as enabled"
  else
    gsettings set org.gnome.shell enabled-extensions "${current%]}, '$uuid']" && ok "marked as enabled"
  fi
}

install_one() {
  local want="$1" line name repo uuid branch asset
  line="$(echo "$REGISTRY" | grep -E "^${want}\|" || true)"
  [ -n "$line" ] || { warn "unknown extension '$want' (try --list)"; return 1; }
  IFS='|' read -r name repo uuid branch asset <<<"$line"

  info "Installing ${bold}${name}${reset} ($uuid)"
  local tmp; tmp="$(mktemp -d)"
  TMPDIRS+=("$tmp")

  if [ "$asset" != "-" ]; then
    curl -fsSL -o "$tmp/ext.zip" "https://github.com/$OWNER/$repo/releases/latest/download/$asset" \
      || die "could not download release zip for $name"
    gnome-extensions install --force "$tmp/ext.zip" >/dev/null
    ok "installed latest release"
  else
    curl -fsSL "https://codeload.github.com/$OWNER/$repo/tar.gz/refs/heads/$branch" | tar -xz -C "$tmp" \
      || die "could not download source for $name"
    local src; src="$(find "$tmp" -mindepth 2 -maxdepth 2 -name metadata.json -printf '%h\n' | head -n1)"
    [ -n "$src" ] || die "metadata.json not found in $repo"
    mkdir -p "$EXT_DIR"
    rm -rf "${EXT_DIR:?}/$uuid"
    cp -r "$src" "$EXT_DIR/$uuid"
    rm -rf "$EXT_DIR/$uuid/.git" "$EXT_DIR/$uuid/.github"
    if [ -d "$EXT_DIR/$uuid/schemas" ] && command -v glib-compile-schemas >/dev/null; then
      glib-compile-schemas "$EXT_DIR/$uuid/schemas"
    fi
    ok "installed from $branch"
  fi
  enable_ext "$uuid"
}

main() {
  [ $# -gt 0 ] || { list; echo; echo "Usage: install.sh <name> [<name> ...]"; exit 0; }
  case "$1" in -l|--list|-h|--help) list; exit 0 ;; esac

  need curl; need tar; need gnome-extensions
  local failed=0
  for e in "$@"; do install_one "$e" || failed=1; done

  echo
  if [ "${XDG_SESSION_TYPE:-}" = "wayland" ]; then
    info "Log out and back in to load new extensions (Wayland)."
  else
    info "Press Alt+F2, type r and Enter to reload GNOME Shell, or log out and back in."
  fi
  exit $failed
}

main "$@"
