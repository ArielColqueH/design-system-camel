# Analytics of the documentation site

Code: `docs/analytics.js`. Only the docs site has analytics. The npm package has none.

It sends the same event to Google Analytics, Mixpanel and PostHog, in the same accounts and with the same naming rules as arielcolqueh.com (see `docs/analytics-tracking-plan.md` in that project). It runs only on ds.arielcolqueh.com and the Firebase addresses of this site. Add `?analytics=on` to test it elsewhere.

There is no Hotjar, no session recording and no autocapture. Text that people type is never sent.

## On every event

| Property | Values |
|---|---|
| `site` | `design_system`. Use it to separate the docs from the portfolio |
| `page_type` | `guide`, `foundation`, `component`, `chart`, `pattern`, `not_found` |
| `page_name` | The page, such as `button` or `install` |
| `page_view` | The tab: `overview`, `specs`, `behavior`, `playground`, and so on |
| `page_path`, `theme` | As in the portfolio |

## Events

| Event | When | Extra properties |
|---|---|---|
| `page_viewed` | Every page | |
| `page_left` | The page closes | `time_on_page_seconds`, `max_scroll_percent` |
| `nav_link_clicked` | A link in the sidebar, gallery, tabs, pager or text, or to GitHub and npm | `location`, `label`, `destination`, `is_external` |
| `nav_group_opened` | Someone opens a group in the sidebar | `label` |
| `search_opened` | The search opens | |
| `search_result_opened` | A search result is chosen | `label`, `destination` |
| `code_copied` | Code, a class name or a token is copied | `copied` |
| `playground_used` | First change in a playground, once per page | |
| `design_md_downloaded` | DESIGN.md is downloaded | `location` |
| `theme_changed` | The theme changes | `theme` (the new one) |
| `mobile_menu_toggled` | The menu opens on a phone | |

## Questions it answers

| Question | Report |
|---|---|
| Are people adopting it? | `code_copied` and `design_md_downloaded`, by week |
| Which components matter? | `page_viewed` where `page_type` is `component`, by `page_name` |
| Does the sidebar work? | `nav_link_clicked` by `location`, against `search_opened` |
| Do visitors come from the portfolio? | Funnel: portfolio `page_viewed`, then `page_viewed` with `site` = `design_system` |

## To set up once, by the account owner

1. Google Analytics, Admin, Custom definitions: register `site`, `page_name`, `page_type` and `location` as event dimensions.
2. Google Analytics, Admin, Events: mark `code_copied` and `design_md_downloaded` as key events.
3. In reports that are only about the portfolio, leave out `site` = `design_system` (or the host ds.arielcolqueh.com).
