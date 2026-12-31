import { RELEASE_VERSION } from './consts';

export interface ChangelogItem {
  icon: string;
  title: string;
  body: string;
}

export interface ChangelogRelease {
  version: string;
  tag: string;
  date: string;
  dateLabel: string;
  summary: string;
  highlights: ChangelogItem[];
  improvements: ChangelogItem[];
}

export const releases: ChangelogRelease[] = [
  {
    version: RELEASE_VERSION,
    tag: `v${RELEASE_VERSION}`,
    date: '2026-12-31',
    dateLabel: 'December 31, 2026',
    summary:
      'Peno 1.3.0 lets you start and steer a session from the phone, makes permission and model choices take effect when you set them, and brings back the window controls on Windows.',
    highlights: [
      {
        icon: 'phone',
        title: 'Start a session from your phone',
        body: 'A new conversation opens a draft chat page where you choose the workspace and agent inline, and text you already typed stays put when you switch either. Model, reasoning effort and permission mode live behind a single composer pill, and model credit multipliers now reach the phone.',
      },
      {
        icon: 'shield',
        title: 'Permissions apply when you set them',
        body: 'New sessions start on Auto, so the first tool call no longer waits for approval. Changing the permission mode mid-session switches the running agent instead of waiting for the next launch, and the full-access banner clears once access is granted.',
      },
      {
        icon: 'brain',
        title: 'The model you pick is the model that runs',
        body: 'A session model survives an agent restart, a daemon restart or an effort change instead of falling back to the command line default, and the first message after a model change is marked with a divider on desktop and phone.',
      },
      {
        icon: 'layers',
        title: 'A queue you can edit',
        body: 'Withdraw a queued prompt back into the composer, remove it, promote it, or resume a paused queue from the phone. An entry already waiting on a steer locks its edit actions and shows an explicit steering state instead of doing nothing.',
      },
    ],
    improvements: [
      {
        icon: 'monitor',
        title: 'Windows window controls restored',
        body: 'Main and settings windows keep their frames, caption buttons and opaque background again.',
      },
      {
        icon: 'globe',
        title: 'Devices and workspaces with real identity',
        body: 'Paired desktops show their own computer name instead of a numbered placeholder, you can rename this phone, and a new workspace that points at a GitHub repository picks up its icon on its own.',
      },
      {
        icon: 'sparkle',
        title: 'Steadier lists and switches',
        body: 'Workspace and session lists get refined interactions, and a prompt waits for a model switch to finish before it is sent.',
      },
    ],
  },
  {
    version: '1.2.0',
    tag: 'v1.2.0',
    date: '2026-12-30',
    dateLabel: 'December 30, 2026',
    summary:
      'Peno 1.2.0 makes phone-to-desktop links faster and more dependable, adds offline browsing and workspace settings on mobile, and removes redundant work from the daemon and desktop app.',
    highlights: [
      {
        icon: 'wifi',
        title: 'Reliable phone-to-desktop links',
        body: 'Pairing over the relay now provisions a fallback route on the same approval, and failover is quicker when a connection drops. Paired devices show the measured phone-to-desktop latency, and cancelling a relay offer no longer breaks a working direct connection.',
      },
      {
        icon: 'phone',
        title: 'Offline browsing and workspace settings',
        body: 'Mobile caches the directory and conversations, so it opens with your last known state before the desktop answers. Workspace settings arrive on mobile, with uploaded image and GitHub workspace icons, and workspace disclosures stay on the phone.',
      },
      {
        icon: 'gauge',
        title: 'Faster daemon and desktop',
        body: 'Git and workspace scans run off the engine thread, state writes are debounced onto a background writer, unchanged snapshots are skipped, and engine and agent queues are bounded, so large workspaces stay responsive.',
      },
      {
        icon: 'chat',
        title: 'Lists that open ready',
        body: 'Last-message previews are persisted, so conversation and device lists render immediately instead of waiting for a full state snapshot.',
      },
      {
        icon: 'shield',
        title: 'Steadier sessions',
        body: 'Signals are released when a session or workspace is removed, the engine exits cleanly with its handle, images embedded in agent tool results now render, and reconnects no longer surface stale usage errors.',
      },
    ],
    improvements: [
      {
        icon: 'refresh',
        title: 'Less redundant work',
        body: 'Redundant base64 re-encoding on link payloads is gone, and mobile views follow engine changes instead of polling.',
      },
      {
        icon: 'monitor',
        title: 'Desktop polish',
        body: 'Reply token usage sits beside the relative time on hover, and narrow usage rows and agent setting rows stay compact.',
      },
      {
        icon: 'timer',
        title: 'Cleaner updates',
        body: 'macOS downloads and update archives ship as clean zips, so in-app updates no longer risk a broken code signature.',
      },
    ],
  },
  {
    version: '1.1.0',
    tag: 'v1.1.0',
    date: '2026-12-28',
    dateLabel: 'December 28, 2026',
    summary:
      'Peno 1.1.0 is a major update with a refreshed interface, easier phone pairing, smarter conversations, and more platforms.',
    highlights: [
      {
        icon: 'palette',
        title: 'Refreshed desktop and mobile experience',
        body: 'Redesigned home, session, pairing and device screens with a unified card layout, Peno branding and consistent agent icons. Mobile home now shows subscription usage, supports cross-workspace search and opens conversations instantly while messages load. Settings and workspace editors are cleaner modal dialogs, workspaces can be renamed or deleted from the sidebar, and folders can be dropped anywhere in the desktop window.',
      },
      {
        icon: 'qr',
        title: 'Simpler phone connection',
        body: 'Link v2 with direct LAN connections, in-app QR scanning and peno:// pairing on mobile, multiple phones connected at once, desktop aliases, clearer device status with device model and OS, and safe unpairing that syncs back to the desktop. If the relay is unavailable, pairing falls back to LAN-only.',
      },
      {
        icon: 'chat',
        title: 'Smarter conversations',
        body: 'Queue follow-up messages or steer a running turn mid-response, answer dynamic question prompts from agents, copy user messages, view exact token counts on hover, and use real-time voice dictation on desktop and mobile.',
      },
      {
        icon: 'brain',
        title: 'More control over agents and models',
        body: 'Choose the thinking level per model from a hover menu, set default thinking and permission preferences, refresh model catalogs with better caching, and install missing local agent CLIs from Settings. Windows support includes local agent installs, sleep prevention and process cleanup.',
      },
      {
        icon: 'gauge',
        title: 'Usage and quotas',
        body: 'Quota cards for more providers, including Command Code, arranged in an adaptive grid with independent refresh, safer timeouts and clearer refresh states.',
      },
      {
        icon: 'settings',
        title: 'Settings and devices',
        body: 'New About page with software updates, HTTP proxy settings for usage and agents, and an improved remote connection settings page.',
      },
      {
        icon: 'monitor',
        title: 'More platforms',
        body: 'Windows and Linux desktop builds, separate macOS builds for Apple Silicon and Intel, Android in-app updates with independent Android releases, and iOS TestFlight release tooling.',
      },
    ],
    improvements: [
      {
        icon: 'refresh',
        title: 'Faster model and quota loading',
        body: 'Model catalogs refresh faster and thinking levels are cached across restarts; quota cards refresh independently with timeouts so one slow provider does not block the rest.',
      },
      {
        icon: 'timer',
        title: 'Mobile opens conversations sooner',
        body: 'The chat screen appears immediately and loads messages as they arrive, with loading skeletons and animated indicators.',
      },
      {
        icon: 'wifi',
        title: 'More reliable connections',
        body: 'Link session frames and relay queues are more robust, and relay registration recovers automatically.',
      },
      {
        icon: 'shield',
        title: 'Stable daemon operation',
        body: 'Improved engine I/O, environment isolation, snapshots and persistence, with clearer detection of stale debug daemons and build mismatches.',
      },
      {
        icon: 'sparkle',
        title: 'Smaller, smoother details',
        body: 'Compact token counts, reduced UI clutter, better keyboard handling on mobile, and native icons throughout.',
      },
    ],
  },
  {
    version: '1.0.0',
    tag: 'v1.0.0',
    date: '2026-12-24',
    dateLabel: 'December 24, 2026',
    summary:
      'Peno 1.0.0 is the first stable release of Peno. It brings together a desktop app, a mobile companion app and a background daemon for driving local agent CLIs from your computer or your phone.',
    highlights: [
      {
        icon: 'monitor',
        title: 'Desktop app with a daemon-owned runtime',
        body: 'Agent processes, session state, approvals and remote links live in the Peno daemon, so sessions keep running even when the desktop window is closed or reopened. Includes native menus and shortcuts, a settings window, workspace icons and custom names, sidebar search, drag-to-resize, branch switching, folder reveal, and idle sleep prevention while your phone is in control.',
      },
      {
        icon: 'layers',
        title: 'Many agent providers in one place',
        body: 'Claude Code, Pi, Codex, Qoder, CodeBuddy, Antigravity, Command Code, OpenCode, DeepSeek Harness and fx share one ACP integration, with local CLI detection, per-agent defaults, model and reasoning-effort selection, permission modes, and automatic model catalog caching.',
      },
      {
        icon: 'phone',
        title: 'Mobile companion for iOS and Android',
        body: 'Pair your phone with a desktop using a QR link or the encrypted relay, then view and control shared sessions. Queue prompts, respond to approvals, stop turns, switch workspaces, pick agents and models, search sessions, and browse grouped tools and thinking steps. Pairing persists and reconnects automatically, with diagnostics and retry controls.',
      },
      {
        icon: 'chat',
        title: 'Smarter conversations',
        body: 'A message timeline with grouped process steps, collapsible thinking and tool details, inline images, markdown and code rendering, file attachments, file mentions, slash commands, session titles, token usage and speed statistics, timestamps, copy actions, and English/Chinese interface switching. New sessions start as single drafts, and model and effort settings are restored with the session.',
      },
      {
        icon: 'sparkle',
        title: 'Bots and scheduled automations',
        body: 'Create local bots with their own home workspace and persona, manage their avatars and settings, and run scheduled automations with model-aware thinking levels. Bot data and queued turns are handled safely across restarts.',
      },
      {
        icon: 'refresh',
        title: 'Self-updates and release packaging',
        body: 'Signed in-app updates on desktop, plus release tooling for macOS and Android APKs.',
      },
    ],
    improvements: [
      {
        icon: 'shield',
        title: 'No duplicate daemons',
        body: 'Prevented duplicate daemon processes and cleaned up leaked test processes.',
      },
      {
        icon: 'file',
        title: 'Hardened session handling',
        body: 'Hardened session replay, tool call ordering, history loading and image handling.',
      },
      {
        icon: 'wifi',
        title: 'Steadier reconnects',
        body: 'Improved reconnect and relay session stability, and kept runtime tasks alive when the desktop window is closed.',
      },
      {
        icon: 'timer',
        title: 'Lighter startup',
        body: 'Reduced startup and history-loading overhead, and trimmed desktop message-list rendering costs.',
      },
    ],
  },
];
