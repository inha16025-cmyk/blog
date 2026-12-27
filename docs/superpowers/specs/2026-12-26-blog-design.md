# Blog design

## Intent
A personal writing blog read by the author and one or two friends. Quiet look (mood "B"), serial writing, owner-editable title, menu and categories.

## Goals
- Menu: 글, 글타래 by default; rename, reorder, hide, add (category, about, search).
- Categories (one per post, unordered) and series (ordered, ongoing/complete) are separate.
- Home: latest post, then its series with 목차 / 목록 / 이어읽기.
- Reader panel "가": font (KoPubWorld Batang/Dotum), size, line height, width; stored per browser.
- Publish switch per post. Deleted category leaves posts as 미분류.
- noindex.

## Non-goals
Accounts, paid posts, comments, access control, in-site admin screen.

## Constraints
Static, free hosting (GitHub Pages), public repo (drafts visible there; accepted).

## Approaches
- Astro + Pages CMS (picked): markdown per post, browser editing, full control of layout.
- Hugo: faster builds, layout harder to adjust.
- Writing on Postype: least work, not the author's own place.
