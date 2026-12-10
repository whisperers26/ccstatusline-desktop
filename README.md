# ccstatusline desktop

**Your [ccstatusline](https://github.com/sirmalloc/ccstatusline) status line, in the Claude Code desktop app, in the VS Code extension's chat panel and in the AI Assistant chat of JetBrains IDEs too.**

ccstatusline desktop is a fork of ccstatusline. A terminal session of Claude Code shows a status line by running a `statusLine` command; the desktop app runs no such command, and neither does the VS Code extension's chat panel or a JetBrains IDE that runs Claude in its AI chat, so the line disappears in all three. This fork adds two things: a Claude Code mod (a plugin) that draws the same lines in the band above the prompt of the desktop app and of the VS Code panel, and a [JetBrains plugin](#jetbrains-ides), installed with one command, that draws them above the chat's input.

In the desktop app:

```text
Model: Opus 5.5 | Ctx: 183.4k | ⎇ main | (+12,-3) | Thinking: high
Total: 22.7M | Session: 42.5% | Reset: 1hr 59m | Weekly: 15.0% | Weekly Reset: 3d 11hr
╭──────────────────────────────────────────────────────────────────────────────────────╮
│ > your prompt                                                                        │
╰──────────────────────────────────────────────────────────────────────────────────────╯
```

- **Desktop app**: your ccstatusline layout, with its widgets, colours, links and as many lines as you configured, refreshed after every turn and on a timer.
- **VS Code**: the same band above the prompt of the Claude Code extension's chat panel, [from extension 2.1.299](#in-vs-code).
- **Terminal**: ccstatusline itself, exactly as upstream ships it, under the prompt. The mod draws nothing there; where your terminal has no ccstatusline yet, it [installs it for you](#in-a-terminal). The engine under `src/` is unmodified upstream code, so the `statusLine` command, the configuration TUI and every widget work as the [ccstatusline docs](docs/USAGE.md) describe.
- **JetBrains IDEs, Android Studio included**: the same lines above the input of an AI Assistant chat with Claude, drawn by a small plugin that [one command installs](#jetbrains-ides).
- **One layout for all**: the mod reads the same `~/.config/ccstatusline/settings.json` the terminal does.

## With or without ccstatusline

> [!IMPORTANT]
> **ccstatusline desktop works with or without ccstatusline already installed.** It carries its own copy of the ccstatusline engine (2.2.32) for the band. In a terminal the status line is always ccstatusline's own: where you have none, the mod installs ccstatusline 2.2.32 for you, and the two share one layout.

How it goes with the ccstatusline in your terminal depends on that one's version:

| The ccstatusline in your terminal | What the mod does | `/ccstatusline-desktop edit` |
| --- | --- | --- |
| None | Installs 2.2.32 and sets it as your `statusLine`, without asking | On |
| **2.2.29 to 2.2.32** (compatible) | Nothing; your layout carries over | On |
| Older than 2.2.29 | Offers to upgrade it to 2.2.32 | **Off** until you do |
| Newer than 2.2.32 | Offers to reinstall 2.2.32 in its place | **Off** until you do |

> [!WARNING]
> **With a ccstatusline older than 2.2.29 or newer than 2.2.32, the band still draws, but `/ccstatusline-desktop edit` is switched off.** You can keep changing the layout with your own `ccstatusline` command, and the band draws what it saves. To turn `edit` back on, bring your ccstatusline to 2.2.32: the mod [offers it in one click](#in-a-terminal).

## Install

You need a recent Claude Code (tested with 2.1.296) and Node.js 14 or later on your `PATH` (the mod runs the ccstatusline engine with it; [bun works too](#options)). Mods are an early-access part of Claude Code, so an update to it can change what a mod may do before this one catches up.

From any shell:

```bash
claude plugin install ccstatusline-desktop --marketplace whisperers26/ccstatusline-desktop
```

or, inside a terminal session of Claude Code, `/plugin install ccstatusline-desktop --marketplace whisperers26/ccstatusline-desktop`. The desktop app's own prompt does not take `/plugin`; a plugin installed from a shell at the default user scope loads there too. Start a new desktop session and the band appears above the prompt.

That installs the latest release, not the tip of `main`.

The plugin is all you need. It carries its own copy of the ccstatusline engine for the band, and where you have never used ccstatusline the band shows its default layout.

### In VS Code

The chat panel of Anthropic's Claude Code extension draws the band from extension version 2.1.299. There is nothing else to install: a plugin installed as above, at the default user scope, loads there too. Start a new conversation in the panel and the band appears above the prompt. It has been tested with Claude Code's mod test kit only, not yet seen in VS Code.

With the extension's `claudeCode.useTerminal` setting on, Claude Code runs in a terminal, and the status line there is [ccstatusline's own](#in-a-terminal).

### In a terminal

The mod draws no band in a terminal. A terminal's status line is ccstatusline's own, run by the `statusLine` command of Claude Code's settings, which Claude Code hands everything a status line gets and runs again the moment something changes (the thinking effort as you pick it, `max` included).

Where your terminal runs no status line, the mod puts ccstatusline there at the first draw of a session, in the desktop app or a terminal, without asking:

- It installs ccstatusline 2.2.32 globally with npm (`npm install -g ccstatusline@2.2.32`), or with bun where there is no npm. A global ccstatusline that is already there is kept.
- It sets the `statusLine` ccstatusline's own installer writes for a global install (`"command": "ccstatusline"`) in Claude Code's `settings.json`.

On Windows the command is written as `CCSTATUSLINE_WIDTH=$COLUMNS ccstatusline`, and a ccstatusline you already have there gets the same prefix at a session's first draw. ccstatusline looks for no terminal width on Windows, and without one a flex separator pushes nothing to the right edge; Claude Code (2.1.153 or later) sets `COLUMNS` for a status line command, which it runs with Git Bash, and the prefix hands that on. It is left out where you set `CCSTATUSLINE_WIDTH` yourself. ccstatusline's own configurator does not know the prefixed command as its install, and may offer to install again: that writes the plain command, which the mod prefixes again.

It says what it did in the transcript. An install that fails (no npm, no network) is said there too and not tried again by itself; `/ccstatusline-desktop update` or `/ccstatusline-desktop edit` tries again. The same goes for a `statusLine` that still runs a ccstatusline whose package was removed (what `npm uninstall -g ccstatusline` alone leaves behind): the package is installed again. A `statusLine` that runs another tool is left alone, and so is one that reaches ccstatusline through a script of your own, or one set in a project's settings.

If ccstatusline is already set up in your terminal, it carries on as before, and the band reads the same settings file, so the layout you have carries over.

To build your own layout, run `/ccstatusline-desktop edit`. It asks first, then opens the configuration TUI in a new terminal window: the TUI of the very engine the mod runs, so the two always agree. Where no window can be opened (a Linux machine with none of the common terminals, a session over SSH), it prints the command to paste into a terminal instead, as plain `/ccstatusline-desktop` always does. Your terminal's own `ccstatusline` command opens the same TUI. Do not reach for `ccstatusline@latest` here: once upstream is ahead of this fork, a newer TUI can save a widget or an option the bundled engine does not know yet, and the band may not show it. [docs/USAGE.md](docs/USAGE.md) covers every widget and option.

One settings file for both only works while the two agree on what is in it, which they do when your terminal's ccstatusline is of version 2.2.29 to 2.2.32. The mod's engine saves the file in the format 2.2.29 introduced, and an older ccstatusline reading it shows what the layout says to hide (`no git`, an empty count); a newer one may keep options there that a save from the mod's configurator drops. So when your `statusLine` runs a ccstatusline outside that range, the mod asks what to do about it, once per version at a session's first draw and every time you run `/ccstatusline-desktop edit`:

| Your terminal's ccstatusline | What the dialog offers |
| --- | --- |
| Older than 2.2.29 | **Upgrade to 2.2.32**, or **Continue anyway** |
| Newer than 2.2.32 | **Reinstall 2.2.32**, or **Continue anyway** |

- **Upgrade** and **Reinstall** do the same thing: they install 2.2.32 over a global install, with the package manager that holds it (`npm install -g ccstatusline@2.2.32`, or `bun add -g`), or make an `npx` or `bunx` command name that version.
- **Continue anyway** changes nothing: the band goes on drawing, and that version is not asked about again until you run `/ccstatusline-desktop edit`. While it stands, `/ccstatusline-desktop edit` opens no configurator, since a layout saved from the mod's is one your ccstatusline reads differently, or loses options from. It asks the same question again and, left unanswered or answered the same, says how to change the layout meanwhile: with your own `ccstatusline` command.

A change to Claude Code's `settings.json` keeps the file as it was beside it, as `settings.json.before-ccstatusline-desktop`, and none touches your layout.

### Update

The recommended way to update is from inside a session of Claude Code, in the desktop app or a terminal:

```text
/ccstatusline-desktop update
```

It first brings your terminal's own ccstatusline to 2.2.32, [as a session's first draw does](#in-a-terminal), with one difference: an older one is upgraded without a question. So a terminal with no ccstatusline gets it installed, an older one is upgraded, and a newer one is asked about (reinstall 2.2.32, or continue anyway). Whatever comes of that, it then asks what to update, and does it:

| Answer | What happens |
| --- | --- |
| **The mod** | The mod is updated to the latest release. Sessions you start afterwards run the new version; the one you are in keeps the version it started with. |
| **The JetBrains plugin** | The [JetBrains plugin](#jetbrains-ides) of the mod's version is installed in every supported IDE on the machine, or put in place of the one there. This is also how to install it the first time. Restart an IDE to load it. |
| **Both** | The mod first, then the plugin of that same new release, so that the two stay of one version. |
| **Not now** | Nothing. |

To update by hand instead, or from a script, where there is nobody to answer the question:

```bash
claude plugin marketplace update ccstatusline-desktop
claude plugin update ccstatusline-desktop@ccstatusline-desktop
claude -p "/ccstatusline-desktop jetbrains"   # then the JetBrains plugin, of the mod's new version
```

### Uninstall

From inside a session of Claude Code, in the desktop app or a terminal:

```text
/ccstatusline-desktop uninstall
```

It asks what to uninstall, and does it:

| Answer | What happens |
| --- | --- |
| **The mod** | The mod is uninstalled, and the marketplace it was installed from is removed. The session you are in keeps the band until it ends; sessions you start afterwards have none. |
| **The JetBrains plugin** | The [JetBrains plugin](#jetbrains-ides) is taken out of every supported IDE on the machine. Restart an IDE that is open to unload it; one that holds the plugin's files open has to be closed first. |
| **Both** | The JetBrains plugin first, then the mod. |
| **Not now** | Nothing. |

Your layout in `~/.config/ccstatusline/settings.json` is ccstatusline's own and stays, and so does the ccstatusline in your terminal, the one the mod installed included. To take that one out too, remove the `statusLine` from Claude Code's `settings.json` and run `npm uninstall -g ccstatusline`.

To uninstall by hand instead, or from a script, where there is nobody to answer the question:

```bash
claude plugin uninstall ccstatusline-desktop@ccstatusline-desktop
claude plugin marketplace remove ccstatusline-desktop
```

The JetBrains plugin is removed by hand from an IDE's **Settings | Plugins | Installed**.

## Use

There is nothing to do: the band draws itself wherever the mod is enabled.

| Where | What draws the status line |
| --- | --- |
| Desktop app | The mod, in the band above the prompt |
| VS Code extension's chat panel | The mod, in the band above the prompt |
| Terminal | ccstatusline itself, under the prompt, run by the `statusLine` of your Claude Code settings; the mod [installs it](#in-a-terminal) where there is none, and draws nothing there |
| JetBrains AI Assistant chat with Claude | The [JetBrains plugin](#jetbrains-ides), above the chat's input, from the lines the mod runs |

The command `/ccstatusline-desktop` does one of five things, by what follows it:

| Command | What it does |
| --- | --- |
| `/ccstatusline-desktop` | Prints the current lines as text, the path of the settings file behind them and the command that opens the configurator. When the band shows `ccstatusline desktop: the engine did not run (...)` instead of your lines, it says how the engine is being run. |
| `/ccstatusline-desktop edit` | Where your terminal's ccstatusline is of a [version out of range](#in-a-terminal), first asks whether to bring it to the engine's version, and while it is left as it is, stops there: [edit is off](#with-or-without-ccstatusline). Otherwise asks whether to open the configurator, and on a yes opens it in a new terminal window: through `start` on Windows, Terminal on macOS, and elsewhere the first of `x-terminal-emulator`, `gnome-terminal`, `konsole`, `xfce4-terminal`, `kitty`, `alacritty` and `xterm` on your `PATH`. A layout saved there shows in the band at its next refresh. In a `claude -p` run there is nobody to ask, and it prints the command to paste instead. It has been run on Windows only. |
| `/ccstatusline-desktop update` | First installs ccstatusline in a terminal that has none, upgrades an older one, and asks about a newer one. Then asks what to [update](#update): the mod, the JetBrains plugin, or both. The recommended way to update the mod, and to install or update the JetBrains plugin. In a `claude -p` run there is nobody to ask, and it prints the commands to run instead. |
| `/ccstatusline-desktop uninstall` | Asks what to [uninstall](#uninstall): the mod, the JetBrains plugin, or both. In a `claude -p` run there is nobody to ask, and it prints the command to run instead. |
| `/ccstatusline-desktop jetbrains` | Installs the [JetBrains plugin](#jetbrains-ides) of the mod's version without asking: what a script, or a `claude -p` run, uses. |

### Options

Set them when you install, with `--config refreshSeconds=10`, or later from any shell:

```bash
echo '{"refreshSeconds": "10"}' | claude plugin configure ccstatusline-desktop@ccstatusline-desktop --values-stdin
```

In a terminal session, `/plugin configure ccstatusline-desktop@ccstatusline-desktop` asks for them instead. A change applies to the sessions you start after it.

| Option | Default | What it does |
| --- | --- | --- |
| `refreshSeconds` | `30` | How often the lines are run again while nothing else refreshes them. A finished turn, a model switch, a compaction and a resized band always do. At least 5; `0` turns the timer off. |
| `runtime` | `node` | The command that runs the engine: `node`, `bun`, or the full path to either when the app does not find it on its `PATH`. |

## JetBrains IDEs

JetBrains AI Assistant runs Claude Code through [ACP](https://www.jetbrains.com/help/ai-assistant/acp.html), where Claude Code has nothing to draw on, so the mod's band never appears in the AI chat. The folder `jetbrains/` holds a plugin for the IDE that puts it there, above the chat's input:

```text
Model: Sonnet 5.5 | Thinking: high | Ctx: 39.5k | Total: 117.9k | Cost: $0.00          ⎇ main
Session: 7.0% | Reset: 3hr 29m | Weekly: 10.0% | Weekly Reset: 2d 13hr 39m           (+1,-1)
╭──────────────────────────────────────────────────────────────────────────────────────╮
│ Type your task, use @ to add files or / for commands                                 │
╰──────────────────────────────────────────────────────────────────────────────────────╯
```

Each chat shows the lines of its own Claude session, refreshed as the mod refreshes them. A chat narrower than a line cuts it at its edge and ends it in `...`, as a terminal does, a link opens on a click, and a chat with another agent shows no band. Claude counts whether you [added it as an ACP agent yourself](#claude-on-your-own-subscription) or use the Claude agent AI Assistant comes with (that one runs an older Claude Code of its own); Junie and other agents are not Claude Code, and the mod does not run in them.

You need the mod installed in Claude Code as [above](#install) and an IDE of the 2026.1 line or later with JetBrains AI Assistant and Claude as an agent in it. Android Studio is such an IDE, with JetBrains AI Assistant installed from its plugins page. Then, inside a session of Claude Code, run

```text
/ccstatusline-desktop update
```

and answer **The JetBrains plugin**. That downloads the plugin of the mod's own version from this repository's [releases](https://github.com/whisperers26/ccstatusline-desktop/releases) and puts it in the plugins folder of every JetBrains IDE of 2026.1 or later it finds on the machine, Android Studio among them, saying which. Restart the IDE and open a chat with Claude. An IDE that is open may hold the old plugin, and the command then says to close it first.

Later, the same command with **Both** [updates](#update) the mod and the plugin together, so that the two stay of one version.

From a shell, with nobody to answer a question, `claude -p "/ccstatusline-desktop jetbrains"` installs the plugin of the mod's version straight away.

### Installing the zip by hand

The plugin is not on JetBrains Marketplace. Where the command does not find your IDE, or you would rather not have it write there, install the same zip yourself; the steps are the same in every JetBrains IDE, and in Android Studio:

1. Download `ccstatusline-desktop-<version>.zip` from the [latest release](https://github.com/whisperers26/ccstatusline-desktop/releases/latest). Do not unpack it.
2. In the IDE, open **Settings** (**Ctrl+Alt+S**, or **⌘ ,** on macOS) and choose **Plugins**.
3. Click the gear (⚙) at the top of the page, then **Install Plugin from Disk...**, and pick the zip.
4. Click **OK** and restart the IDE when it asks.

To update, do the same with the newer zip. To remove the plugin, find ccstatusline desktop under **Plugins | Installed** and uninstall it.

The zip is Java and holds nothing of the machine it was built on, so the one zip serves Windows, macOS and Linux. It is built against one IDE's AI Assistant and has been run on Windows only; to build it against your own IDE instead, see [Development](#development).

Three things to know:

- The plugin draws in a slot of AI Assistant's chat that JetBrains does not document, and reads the chat's session id from AI Assistant's own classes. An AI Assistant update can change either. Should the chat misbehave after one, disable the plugin until a release catches up. [Building the plugin](#development) against your own IDE tells you whether it still fits: the build checks that the slot is still declared and that the classes still fit, and fails where they do not.
- From the first AI chat an IDE with the plugin shows, and until that IDE closes, every Claude Code session on the machine that is on no surface of Claude Code's own (an IDE's, an SDK host's, a `claude -p` run) keeps a small snapshot of its lines under `~/.cache/ccstatusline-desktop`, which costs it a run of the engine at its start, after each turn and on the timer. With no such IDE running, sessions keep none.
- It has been run on a local project in Rider, and builds against the AI Assistant of PyCharm, RustRover and Android Studio too. A project opened through remote development has not been tried.

### Claude on your own subscription

The Claude agent AI Assistant comes with signs in with a JetBrains AI subscription or an Anthropic API key, not with a Claude plan. To have the chat run on your Pro or Max plan instead, add Claude Code to the IDE as an ACP agent of your own:

1. Sign Claude Code in with your plan, if it is not already: run `claude` in a terminal, then `/login`.
2. In the IDE, open the **AI Chat** tool window, click the more button (⋯) in its upper-right corner and choose **Add Custom Agent**. The IDE creates `~/.jetbrains/acp.json` and opens it.
3. Add an entry under `agent_servers` and save the file:

   ```json
   {
     "agent_servers": {
       "Claude Max": {
         "command": "npx",
         "args": ["-y", "@agentclientprotocol/claude-agent-acp"]
       }
     }
   }
   ```

   On Windows the command is `npx.cmd`. The key is the name the chat shows, and is yours to choose.
4. Pick that agent in the chat's agent selector. Where it does not show, check the file's JSON and restart the IDE.

The entry runs the [ACP adapter for Claude Code](https://github.com/agentclientprotocol/claude-agent-acp) with Node.js, which the mod needs on your `PATH` anyway, and the adapter uses the sign-in of step 1. Leave `env` out of the entry: an `ANTHROPIC_API_KEY` there bills the API, not your plan. JetBrains describes the file's other fields in its [ACP page](https://www.jetbrains.com/help/ai-assistant/acp.html).

## How it works

```text
Claude Code session ──▶ mod (mod/hooks) ──▶ status line input, as JSON on stdin
                                                    │
                                                    ▼
band above the prompt ◀── styled spans ◀── ccstatusline engine (mod/engine), run with node
```

1. The mod gathers what a terminal's `statusLine` command is handed: the session and its transcript, the model, the context window, cost, and the 5-hour and weekly rate limits.
2. It runs the ccstatusline engine on that input. The engine does what it always does: reads your settings, the transcript and git, and prints lines styled with ANSI escape codes.
3. The mod turns that output into coloured text and draws it in the band, one row per line.

The engine in `mod/engine` is the published `ccstatusline` release of the version this repository is at, fetched from npm by [`mod/scripts/sync-engine.mjs`](mod/scripts/sync-engine.mjs). It is the same code `npx ccstatusline` runs under a terminal, which is why both places agree.

### In a JetBrains IDE

A session an IDE hosts has no surface that asks the mod to draw, so step 3 has nowhere to go. There the two halves meet in a folder under the home directory instead:

```text
JetBrains plugin ──▶ ~/.cache/ccstatusline-desktop/reader                 "a reader is here", once a minute
mod, in the chat's Claude session ──▶ ~/.cache/ccstatusline-desktop/sessions/<session id>.json
JetBrains plugin ◀── that file, read once a second ──▶ band above the chat's input
```

1. The plugin signs life in `reader` from the first AI chat the IDE shows until the IDE closes. A session on no surface keeps a snapshot only while that sign is under five minutes old.
2. Such a session runs the engine at its start, after each turn, and on its timer, at a width no line reaches, and writes the result as JSON: rows of groups of styled spans, or the failure in their place, with the time until which the lines are fresh.
3. AI Assistant keeps the id of the Claude session behind each chat, and that id names the snapshot. The plugin reads the file for the chat on screen and draws it; past its freshness (the session has ended) the lines are drawn faded. With the mod's timer off (`refreshSeconds` of `0`) a snapshot names no such time, and its lines are never faded.

The plugin also drops snapshots no session has written for a week.

### What differs from a terminal

- In the desktop app and in VS Code the lines sit above the prompt, not under it: that is where Claude Code lets a mod draw.
- Claude Code hands a mod a little less than it hands a `statusLine` command. Vim mode, worktree details, lines added and removed, and API duration are missing, so a widget built only on one of those shows its empty state.
- In the desktop app's band the thinking effort follows the picker or `/effort` within a couple of seconds, with one exception: Claude Code gives a mod no way to read `max` (it is kept nowhere but in the session). A `max` picked before the first level the band could see shows at the start of the next prompt, not before. Typing `/effort max` shows at once.
- Powerline separators need a font that has their glyphs. The desktop app draws them only if its code font does.
- The band is drawn in the desktop app and the VS Code extension's chat panel only. A terminal has ccstatusline's own status line, and the mod draws nothing in the mobile app.
- In a JetBrains IDE the lines are as old as the mod's last run, not redrawn on demand, and the engine's colours are a terminal's: one that would be lost on the IDE's theme is moved toward the theme's own text colour until it reads.

## Repository layout

| Path | What it is |
| --- | --- |
| `src/`, `docs/`, `scripts/` | ccstatusline, as upstream ships it |
| `mod/hooks/` | The mod: one hooks module and the files it imports |
| `mod/tests/` | The mod's tests |
| `mod/engine/` | The vendored ccstatusline engine the mod runs |
| `mod/scripts/` | What vendors the engine, what installs the JetBrains plugin from a release, what opens the configurator in a window of its own, what updates the mod, what uninstalls the mod and the JetBrains plugin, and what installs or upgrades the terminal's ccstatusline |
| `jetbrains/` | The JetBrains plugin: its sources, its tests, and the one file that builds it |
| `.claude-plugin/marketplace.json` | Lists `mod/` as the plugin `ccstatusline-desktop` |

## Development

The mod is checked with Claude Code's own tools, not the engine's:

```bash
claude plugin validate mod             # the manifest, and what the hooks module hooks and calls
claude plugin test mod                 # mod/tests, on the terminal and desktop surfaces
claude -p "/ccstatusline-desktop" --plugin-dir mod   # the real engine, end to end, with no model call
node --test mod/scripts/install-jetbrains.test.mjs   # the installer `/ccstatusline-desktop jetbrains` runs
node --test mod/scripts/open-configurator.test.mjs   # what `/ccstatusline-desktop edit` opens the configurator with
node --test mod/scripts/update-mod.test.mjs          # what `/ccstatusline-desktop update` updates the mod with
node --test mod/scripts/uninstall-jetbrains.test.mjs # what `/ccstatusline-desktop uninstall` takes the JetBrains plugin out with
node --test mod/scripts/terminal-ccstatusline.test.mjs   # what looks at the terminal's ccstatusline, installs and upgrades it
```

`claude --plugin-dir mod` loads the mod from this folder for one session and reloads it as you save. It also lays Claude Code's type declarations in `mod/.claude-plugin/types`, after which `npx tsc -p mod` type-checks the mod.

The engine is developed as upstream describes in [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md), with [Bun](https://bun.sh): `bun install`, `bun test`, `bun run lint`. Those commands leave `mod/` alone.

The JetBrains plugin is plain Java, built by [`jetbrains/Build.java`](jetbrains/Build.java) with the Java a JetBrains IDE bundles, against that IDE and its AI Assistant, so the build needs nothing else installed. `<IDE home>` is the folder the IDE is installed in, the one that holds `lib` and `jbr`; on Windows its Java is `<IDE home>/jbr/bin/java.exe`, and on macOS, where the IDE home is inside the application, `/Applications/<IDE>.app/Contents/jbr/Contents/Home/bin/java`.

```bash
"<IDE home>/jbr/bin/java" jetbrains/Build.java test      # compile, and run jetbrains/tests
"<IDE home>/jbr/bin/java" jetbrains/Build.java           # and write jetbrains/out/ccstatusline-desktop-<version>.zip
"<IDE home>/jbr/bin/java" jetbrains/Build.java install   # and put it in that IDE's plugins folder
```

Everything that can be is kept clear of the IDE and tested without one: reading a snapshot, laying a row out, judging a colour, drawing the band. What touches AI Assistant's own classes is in `ChatSessions`, and what touches the IDE in `Band`, `BandProvider`, `IdeLook` and `ReaderLife`; those are checked by compiling and by running the IDE.

To try a change to the mod in the IDE before it is released, start the IDE with `CLAUDE_CODE_PLUGIN_DIRS` set to this clone's `mod` folder: Claude Code then loads the mod from there in the sessions that IDE hosts.

### Releasing

An install does not take whatever is on `main`. The marketplace entry in `.claude-plugin/marketplace.json` names a release tag, and Claude Code installs the mod as it stood at that tag. To release:

1. Set the new version in `mod/.claude-plugin/plugin.json`, and the same version and its tag (`ccstatusline-desktop--v<version>`) in `.claude-plugin/marketplace.json`. Commit and merge to `main`.
2. `claude plugin tag mod --push` creates and pushes that tag, after checking the two files agree.
3. Build the JetBrains plugin at that commit and publish the release with its zip, which is where `/ccstatusline-desktop update`, `/ccstatusline-desktop jetbrains` and a manual install get it:

   ```bash
   "<IDE home>/jbr/bin/java" jetbrains/Build.java
   gh release create ccstatusline-desktop--v<version> jetbrains/out/ccstatusline-desktop-<version>.zip --title "ccstatusline desktop <version>" --generate-notes
   ```

   A release without the zip leaves those commands with nothing to download for that version. Publish it as the latest release: after it has updated the mod, `/ccstatusline-desktop update` takes the plugin of whichever release GitHub calls the latest.

Machines that already have the mod get the release from [`/ccstatusline-desktop update`](#update), or by themselves where the marketplace is set to update automatically.

The JetBrains plugin takes the mod's version when it is built. A machine gets a release's plugin from the same command, answered with **Both** or, once the mod is updated, **The JetBrains plugin**.

### Keeping up with ccstatusline

`src/` carries no changes of its own, so a new upstream release merges cleanly:

```bash
git fetch upstream
git merge upstream/main
node mod/scripts/sync-engine.mjs       # vendor the engine of the new version
claude plugin test mod
```

Then set the new version wherever this file names the engine's (2.2.32 today).

`README.md` is this fork's own; `git config merge.ours.driver true` (once per clone) makes merges keep it without asking.

If you change `src/`, vendor your own build instead: `bun run build && node mod/scripts/sync-engine.mjs --local`.

## Credits

ccstatusline desktop is built on [ccstatusline](https://github.com/sirmalloc/ccstatusline) by [Matthew Breedlove](https://github.com/sirmalloc), which does all of the rendering. Both are released under the [MIT License](LICENSE).
