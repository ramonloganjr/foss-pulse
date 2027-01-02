# foss-pulse

Daily release tracker for free and open source tools that students can use.

A GitHub Actions job runs once a day, checks each tool in [`tools.json`](tools.json), and commits what changed. **The commits in this repo are automated.** Each one maps to something that really happened: a new release, a license change, a project being archived, or the daily stats snapshot.

## Use the data

- [`data/tools.json`](data/tools.json) has the latest version, release date, license and archived status of every tool
- [`history/`](history) has one CSV per month with daily stars and open issues

## Add a tool

Add its name and `owner/repo` to `tools.json` and push. The next run picks it up.

## Current versions

<!-- pulse:start -->
### Writing and office

| Tool | Latest | Released | License |
| --- | --- | --- | --- |
| [Joplin](https://github.com/laurent22/joplin) | v3.7.28 | 2027-01-01 | NOASSERTION |
| [Logseq](https://github.com/logseq/logseq) | 2.0.4 | 2026-12-04 | AGPL-3.0 |
| [ONLYOFFICE Desktop](https://github.com/ONLYOFFICE/DesktopEditors) | v10.0.0 | 2026-10-13 | AGPL-3.0 |
| [draw.io Desktop](https://github.com/jgraph/drawio-desktop) | v33.0.9 | 2026-12-24 | GPL-3.0 |
| [Stirling PDF](https://github.com/Stirling-Tools/Stirling-PDF) | v3.6.3 | 2026-12-24 | NOASSERTION |
| [SumatraPDF](https://github.com/sumatrapdfreader/sumatrapdf) | 3.6.1rel | 2026-04-06 | GPL-3.0 |
| [AppFlowy](https://github.com/AppFlowy-IO/AppFlowy) | 0.16.0 | 2026-12-23 | AGPL-3.0 |
| [AFFiNE](https://github.com/toeverything/AFFiNE) | v0.27.5 | 2026-12-26 | NOASSERTION |

### Design and media

| Tool | Latest | Released | License |
| --- | --- | --- | --- |
| [OBS Studio](https://github.com/obsproject/obs-studio) | 33.1.0 | 2026-12-29 | GPL-2.0 |
| [Shotcut](https://github.com/mltframework/shotcut) | v26.11.15 | 2026-11-16 | GPL-3.0 |
| [OpenShot](https://github.com/OpenShot/openshot-qt) | v4.3.0 | 2026-12-07 | NOASSERTION |
| [Audacity](https://github.com/audacity/audacity) | Audacity-4.0.2 | 2026-11-02 | NOASSERTION |
| [Upscayl](https://github.com/upscayl/upscayl) | v2.15.0 | 2024-12-25 | AGPL-3.0 |
| [Penpot](https://github.com/penpot/penpot) | 2.19.6 | 2026-12-29 | MPL-2.0 |
| [MuseScore](https://github.com/musescore/MuseScore) | v4.7.8 | 2026-12-03 | NOASSERTION |
| [HandBrake](https://github.com/HandBrake/HandBrake) | 1.12.0 | 2026-12-20 | NOASSERTION |

### Coding

| Tool | Latest | Released | License |
| --- | --- | --- | --- |
| [Godot](https://github.com/godotengine/godot) | 4.8-stable | 2026-12-10 | MIT |
| [Neovim](https://github.com/neovim/neovim) | v0.13.0 | 2026-12-09 | NOASSERTION |
| [VSCodium](https://github.com/VSCodium/vscodium) | 1.143.17232 | 2026-10-28 | MIT |
| [Zed](https://github.com/zed-industries/zed) | v1.33.0 | 2026-12-16 | NOASSERTION |
| [JupyterLab Desktop](https://github.com/jupyterlab/jupyterlab-desktop) | v4.6.3-1 | 2026-08-26 | BSD-3-Clause |
| [Arduino IDE](https://github.com/arduino/arduino-ide) | 2.3.11 | 2026-11-12 | AGPL-3.0 |
| [Bruno](https://github.com/usebruno/bruno) | v4.4.0 | 2026-11-24 | MIT |
| [Thonny](https://github.com/thonny/thonny) | v5.0.1 | 2026-10-28 | MIT |
| [Ollama](https://github.com/ollama/ollama) | v0.40.26 | 2026-12-24 | MIT |

### Learning and science

| Tool | Latest | Released | License |
| --- | --- | --- | --- |
| [Anki](https://github.com/ankitects/anki) | 26.11 | 2026-12-09 | NOASSERTION |
| [Kolibri](https://github.com/learningequality/kolibri) | v0.19.5 | 2026-07-13 | MIT |
| [Kiwix Desktop](https://github.com/kiwix/kiwix-desktop) | 2.6.0 | 2026-12-26 | GPL-3.0 |
| [KOReader](https://github.com/koreader/koreader) | v2026.07.1 | 2026-08-01 | AGPL-3.0 |
| [Stellarium](https://github.com/Stellarium/stellarium) | v26.4 | 2026-12-28 | GPL-2.0 |
| [QGIS](https://github.com/qgis/QGIS) | final-3_44_17 | 2026-12-18 | GPL-2.0 |
| [FreeCAD](https://github.com/FreeCAD/FreeCAD) | 26.3 | 2026-12-03 | LGPL-2.1 |

### Privacy and sharing

| Tool | Latest | Released | License |
| --- | --- | --- | --- |
| [KeePassXC](https://github.com/keepassxreboot/keepassxc) | 2.8.0 | 2026-10-21 | NOASSERTION |
| [Bitwarden](https://github.com/bitwarden/clients) | web-v2026.11.6 | 2026-12-29 | NOASSERTION |
| [LocalSend](https://github.com/localsend/localsend) | v1.19.1 | 2026-12-12 | Apache-2.0 |
| [Signal Desktop](https://github.com/signalapp/Signal-Desktop) | v8.39.3 | 2026-12-18 | AGPL-3.0 |
| [Syncthing](https://github.com/syncthing/syncthing) | v2.2.0 | 2026-12-08 | MPL-2.0 |
| [RustDesk](https://github.com/rustdesk/rustdesk) | 1.5.5 | 2026-12-08 | AGPL-3.0 |
<!-- pulse:end -->
