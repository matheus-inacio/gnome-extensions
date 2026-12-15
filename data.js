// Edit this file to add, remove or reorder extensions on the page.
// Fields:
//   id        short name used by install.sh (must match the registry there)
//   repo      GitHub repository name under OWNER
//   uuid      extension UUID from metadata.json
//   ego       extensions.gnome.org path, if published (gets an "Install" button)
//   asset     release asset file name, if the repo publishes a ready-made zip
//   branch    default branch (used for source downloads)
//   shell     supported GNOME Shell versions
//   accent    colour used for the icon, the mockup and the top bar tint
//   image     screenshot in assets/ (otherwise a built-in mockup is drawn)
//   features  short bullet list

window.SITE = {
  owner: "matheus-inacio",
  url: "https://matheus-inacio.github.io/gnome-extensions",
};

window.EXTENSIONS = [
  {
    id: "panel-tint",
    name: "Panel Tint",
    repo: "panel-tint",
    uuid: "panel-tint@matheus-inacio.com",
    branch: "main",
    shell: ["51"],
    accent: "#c64600",
    tagline: "Your top bar takes on the colour of the window below it.",
    description:
      "Paints the top bar with the colour of the maximized window underneath and flips the bar text between light and dark so it stays readable.",
    features: [
      "Event driven: no polling, no work when nothing changes",
      "Automatic light or dark text for contrast",
      "Only reacts to maximized windows",
    ],
  },
  {
    id: "alttab-list",
    name: "Alt+Tab List",
    repo: "alt-tab-list-extension",
    uuid: "alttab-list@matheus-inacio.com",
    ego: "/extension/9494/alttab-list/",
    asset: "alttab-list@matheus-inacio.com.zip",
    branch: "main",
    shell: ["50", "51"],
    accent: "#3584e4",
    image: "assets/alttab.jpeg",
    tagline: "Alt+Tab as a clean vertical list of windows.",
    description:
      "Replaces the GNOME Alt+Tab grid with a vertical list of icons and window titles, so you can read where you are going before you get there.",
    features: [
      "Window titles always visible",
      "Keyboard first, works like the stock switcher",
      "Published on extensions.gnome.org",
    ],
  },
  {
    id: "launch-or-focus",
    name: "Launch or Focus",
    repo: "launch-or-focus",
    uuid: "launch-or-focus@matheus-inacio.com",
    branch: "main",
    shell: ["51"],
    accent: "#9141ac",
    tagline: "One shortcut per app: focus it, or launch it.",
    description:
      "Global shortcuts that focus a window by WM_CLASS or title, or start the app when nothing matches. Replaces custom shortcuts, focus scripts and Activate Window By Title.",
    features: [
      "Match by WM_CLASS or window title",
      "Launches the app when no window is open",
      "Native on Wayland, no helper scripts",
    ],
  },
  {
    id: "arch-up-to-date",
    name: "Arch Up To Date",
    repo: "arch-up-to-date",
    uuid: "arch-up-to-date@matheus-inacio.com",
    branch: "main",
    shell: ["51"],
    accent: "#1793d1",
    tagline: "Pacman, AUR, Flatpak and AppImage updates from the top bar.",
    description:
      "A fast, native update indicator and updater for Arch Linux. Detects your package sources automatically, shows live progress and authenticates with the system prompt.",
    features: [
      "Pacman, AUR helpers, Flatpak, AppManager and Gearlever",
      "Live progress while updating",
      "Native polkit authentication",
    ],
  },
  {
    id: "toptitle",
    name: "TopTitle",
    repo: "TopTitleExtension",
    uuid: "app-title-extension@matheus-inacio.com",
    branch: "main",
    shell: ["46", "47", "48", "49", "50", "51"],
    accent: "#26a269",
    tagline: "The focused window's icon and title, right in the top bar.",
    description:
      "Shows the application icon and title of the focused window in the GNOME top bar, with a lightweight implementation built to keep CPU and memory use low.",
    features: [
      "App icon plus live window title",
      "Minimal CPU and memory footprint",
      "Supports GNOME 46 to 51",
    ],
  },
  {
    id: "rounded-windows-lite",
    name: "Rounded Windows Lite",
    repo: "rounded-windows-lite",
    uuid: "rounded-windows-lite@matheus-inacio",
    asset: "rounded-windows-lite@matheus-inacio.shell-extension.zip",
    branch: "main",
    shell: ["51"],
    accent: "#e5a50a",
    image: "assets/rounded.png",
    tagline: "Soft, squircle-style corners on every window.",
    description:
      "An opinionated, lightweight take on rounded window corners for GNOME, using a squircle shape that matches the look of modern GNOME apps.",
    features: [
      "Squircle corners on all windows",
      "Lightweight shader effect",
      "Ready-made release zip",
    ],
  },
];
