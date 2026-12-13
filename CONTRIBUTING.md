# Contributing to sok-site

This repository holds the S.O.K website, [sok.opalehq.dev](https://sok.opalehq.dev).

## Reporting a problem

The site is changed by the members of the Opale organisation only: they build it along with the
versions of the programs. Your help is still welcome as an issue:

- **A mistake, a broken link or a page that looks wrong**: open an
  [issue](https://github.com/opalehq/sok-site/issues/new/choose)
  with the page address, your browser and what you expected.
- **A translation that reads badly**: open an issue with the page, the language and the wording you
  suggest.
- **A problem with S.O.K itself** (the app, not the site): open the issue in
  [opalehq/S.O.K](https://github.com/opalehq/S.O.K/issues/new/choose) instead.
- **A security flaw**: never in a public issue, see
  [SECURITY.md](https://github.com/opalehq/.github/blob/main/SECURITY.md).

Pull requests from outside the organisation are not merged; a good suggestion in an issue is
carried out by a member.

## For members

How to run and build the site is in the [README](README.md). Changes go through a branch and a
pull request into `master`, merged with a merge commit; Vercel deploys `master`. The pages that
change with a version of S.O.K go on a `release/vX.Y.Z` branch instead, which the release of S.O.K
moves into `master`.

## How the project is run

Roles, decisions and how to become a member of the organisation:
[GOVERNANCE.md](https://github.com/opalehq/.github/blob/main/GOVERNANCE.md). Everyone follows the
[Code of Conduct](https://github.com/opalehq/.github/blob/main/CODE_OF_CONDUCT.md).

The content and the code of this site are not under an open license: all rights reserved.
