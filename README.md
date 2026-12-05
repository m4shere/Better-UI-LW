# Better UI (`better-ui-lw`)

![Preview](theme-thumbnail.jpg)

A sleek dark theme plugin for **LastWave Desktop (3.0.0+)** combining a pure-black canvas, Apple Music iOS-style liquid glass morphism, and Spotify's clean floating three-pane desktop layout.

Created by [m4shere](https://github.com/m4shere).

## Install

Requires LastWave Desktop `3.0.0` or newer (`apiVersion: 1`).

### Official Plugin Store (Recommended)

1. Open **LastWave Desktop** and go to **Settings → Plugins**.
2. In the **Discover** or **Themes** tab, search for **Better UI** (or `@m4shere`) — click **Refresh** if it isn't listed yet.
3. Click **Install** (or pick any variant pill directly on the card to install and activate it).

### Install from GitHub

1. In **Plugins**, click **Install from GitHub**.
2. Enter `m4shere/Better-UI-LW` and click **Install Plugin**.

### Manual Local Install

1. Download or clone `https://github.com/m4shere/Better-UI-LW` (containing `manifest.json`, `theme.css`, and `theme.js`).
2. In **Plugins**, click **Install Local** → **Choose Folder**, then select the `Better-UI-LW` folder.
3. Click **Install & Activate**.

## Features

- **Noir × Spotify Shell:** Pure `#000000` outer frame with floating rounded Sidebar and Main Stage panels, crisp `0.5px` glass hairlines, centered pill search bar, and a pure-white circular Play/Pause control.
- **Apple Music iOS Liquid Glass:** Specular top-edge highlights (`inset 0 0.5px 0`), high-saturation frosted glass surfaces (`backdrop-filter: blur(...) saturate(...)`), and an iOS-inspired Control Center appearance popover.
- **Dynamic Cover Glow:** Projects a smooth, grain-dithered artwork wash across the top of the main content stage that adapts automatically to the playing track (and pauses cleanly on Now Playing, Artist, and Settings views).
- **Clean Vector Icon Pack:** Replaces transport, queue, lyrics, volume, mini-player, and fullscreen glyphs with crisp modern vector geometry while preserving native liked-heart states.
- **Now Playing Symmetric Spectrum:** Subtle, reactive 32-bar audio waveform beneath track metadata in Now Playing (only subscribed while Now Playing is open; rests automatically when paused or in Performance Mode).
- **Mini Player Styling:** Restyles LastWave's native Mini Player with deep OLED scrims, frosted lyric pills, and a pure-white Play button.

## Surface Variants

Switch variants from the theme's Store page or from the **Better UI Control Center** (`✦` button in the player bar or **Alt+B**):

| Variant | Style |
| --- | --- |
| **Noir** *(default)* | Pure `#000000` outer shell, `#0D0D0F` stage, crisp white controls, subtle glass chrome & top cover glow |
| **Liquid Glass** | Full-shell blurred artwork aura with deeper frosted translucent panels, floating glass dock, and bright specular rim highlights |
| **Spotify Studio** | Classic `#121212` elevated studio slate with `#1ED760` active indicators and crisp white player disc |
| **OLED Pure** | Pitch-black `#000000` / `#050507` high-contrast surfaces with minimal blur |

## Control Center (`Alt+B`)

Click the **sparkles** button in the right side of the player dock (or press **Alt+B**) to open the quick appearance sheet:

- **Surface Style:** Switch between `Noir`, `Liquid Glass`, `Spotify Studio`, and `OLED Pure`.
- **Cover Glow:** Toggle the artwork-derived wash across the top of the main stage.
- **Liquid Glass:** Toggle frosted backdrop blur and specular glass surfaces.
- **Floating Panes:** Switch between Spotify-style floating rounded panels and flush edge-to-edge panes.
- **Now Playing Wave:** Toggle the minimal symmetric spectrum ribbon inside Now Playing.

All preferences persist automatically across restarts via `LastWave.storage`.

## Accessibility & Performance

- Respects `prefers-reduced-motion` and LastWave's reduced-motion setting.
- Automatically disables backdrop blur, ambient layers, and live spectrum subscriptions when LastWave's **Performance Mode** is enabled.
