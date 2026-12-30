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
The first run fills this in.
<!-- pulse:end -->
