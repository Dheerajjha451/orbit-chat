# Orbit

![Orbit wordmark](docs/brand/orbit-wordmark.png)

Sometimes there’s something on your mind that you can’t say to anyone. You might want to put it into words once, without keeping a journal entry that you’ll come across later. Orbit gives you a quiet place in Chrome to do just that.

Open Orbit, write as much or as little as you like, and press **Send** when you’re ready to let it go. The text disappears immediately. There’s no audience, inbox, or history to revisit. You can address an avatar, whether it stands for someone you miss, someone you imagine, or your future self. You never need to give Orbit your name or create an account.

Orbit is an open-source wellbeing project. Your writing stays in the popup until you send it or close the window. Orbit never sends your thoughts to another person or service. The [data handling section](#data-handling) explains how that works.

![Orbit writing room with a ringed planet, an avatar selector, a blank writing area, and four themes](docs/popup.png)

## Install in Chrome

Using a release ZIP? Extract the archive, open `chrome://extensions`, enable **Developer mode**, choose **Load unpacked**, and select the extracted folder containing `manifest.json`. Open Chrome's Extensions menu and pin Orbit for quick access.

To build a copy from source, install Node.js 22.12 or newer and pnpm 10.6.1, then run these commands in the repository root.

```sh
pnpm install --frozen-lockfile
pnpm build
```

Follow the same **Load unpacked** steps and select `.output/chrome-mv3/`. After a rebuild, click **Reload** on Orbit's card in Chrome. For live development, run `pnpm dev` and use the browser window launched by WXT.

## Use the room

- Choose **General**, **Insta**, **WhatsApp**, or **Telegram** to change the room's palette. These themes are visual styles and operate independently of those services.
- Open **Writing to** to choose Cosmic Ghost, Future Me, or an avatar of your own. To add someone, enter a name, choose a symbol, and select **Create avatar**. The empty composer offers a greeting addressed to your choice. Your draft follows you when you switch.
- Type a message and click **Send** or press **Enter**. Use **Shift + Enter** for a line break. Sending whitespace alone is disabled.
- Closing the popup ends the session, including any unsent draft. Your next visit starts in General with Cosmic Ghost.

## Data handling

The popup holds the draft, avatar list, selected theme, and temporary send confirmation in React state. The send handler clears the draft. Its callback receives no message text. The extension uses no storage APIs, cookies, analytics, server, or background worker. Fonts, icons, and artwork ship in the extension package. The production manifest requests zero permissions and sets `connect-src 'none'`. WXT's development server uses a local connection for hot reload.

## Codebase

| Location | Responsibility |
| --- | --- |
| `src/entrypoints/popup/` | WXT popup HTML and React bootstrap |
| `src/components/atoms/` | Individual visual elements such as the avatar badge |
| `src/components/molecules/` | Theme picker and identity switcher |
| `src/components/organisms/` | Composer, room display, and avatar manager |
| `src/components/templates/` | Room layout and session interactions |
| `src/constants/` | Available themes, avatar defaults, and name limit |
| `src/types/`, `src/helpers/`, `src/hooks/` | Shared avatar model, creation helper, and session state |
| `src/lib/` | Lucide symbol catalog |
| `src/styles/` | Theme tokens, typography, and popup layout |
| `public/` | Bundled illustration, toolbar icons, and license notices |
| `tests/` | Browser coverage of the production extension |

## Contribute

1. Install the locked dependencies and run `pnpm dev`.
2. Place UI changes in the smallest appropriate component. Add themes in `src/constants/themes.ts` and define their colors in `src/styles/tokens.css`. Register avatar symbols in `src/lib/symbols.ts`.
3. Run the checks below. Install Playwright's Chromium once on your development machine. To use an existing compatible Chromium executable, set `CHROMIUM_PATH` to its full path.
4. In your pull request, describe the user-visible change and how you tested it. Include a popup screenshot for visual changes.

```sh
pnpm check
pnpm build
pnpm exec playwright-core install chromium
pnpm test
```

The browser test loads the built extension in a temporary profile and checks keyboard and button sending, avatar switching, theme changes, session reset, manifest permissions, and external network requests.

## Package a release

Set the release version in `package.json`, then run `pnpm zip`. WXT produces a Chrome ZIP in `.output/`. Extract it into a fresh directory and load that directory in Chrome to check the packaged release. See the [WXT publishing guide](https://wxt.dev/guide/essentials/publishing.html).

## Project logos

The [square mark](docs/brand/orbit-mark.png) is the toolbar icon. The [horizontal wordmark](docs/brand/orbit-wordmark.png) is available for project pages and documentation. Both have transparent backgrounds.

## License

Orbit's source and original artwork use the [MIT License](LICENSE). The release includes the license texts for bundled React libraries, Lucide icons, DM Sans, and Space Mono in [public/licenses](public/licenses/).
