# RowMend analytics and measurement

## What is tracked

RowMend uses Umami for privacy-minimized product analytics. Dataset processing remains in the browser. Analytics must not receive source rows, filenames, column names, project names, generated SQL, table names, profile names, or data values.

The event schema is versioned with `analytics_schema=2`.

### Acquisition

The first campaign parameters seen in a browser tab session are attached to subsequent events:

- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_content`
- `utm_term`
- `landing_path`

Use distinct `utm_content` values for different placements or message variants. Attribution is first-touch within the tab session; opening a new tab starts a separate session context.

### Product usage

The common `dataset_loaded` event records only the product area, data origin, file extension (or `demo`), and optional source/target side. It never records the file name.

- `dataset_origin=user_file`: a visitor selected a local file.
- `dataset_origin=demo`: a built-in sample or preconfigured demo was used.
- `is_demo=true`: the event belongs to a demo flow.
- `is_demo=false`: the event belongs to a non-demo flow.

The page-level data origin is attached to subsequent events, including profiling, cleaning, comparison, workflow execution and export. For Migration Check, source and target origins are tracked separately.

Useful activation signals include `dataset_loaded` with `dataset_origin=user_file`, `workflow_run_completed` with `is_demo=false`, and the corresponding export events. Demo activity remains visible but can be excluded from real-user activation reports by filtering `is_demo=false`.

## Excluding internal tests and automated traffic

Analytics is disabled automatically on localhost, Netlify deploy previews, prerendered pages, browsers advertising Do Not Track or Global Privacy Control, WebDriver sessions, and user agents identified as bots/crawlers. These are heuristics, not a guarantee that every automated request is identified.

To exclude your own normal production browsing, open the site once with:

```
https://rowmend.netlify.app/?rm_analytics=off
```

The preference is stored in that browser and persists across visits. To opt back in, open:

```
https://rowmend.netlify.app/?rm_analytics=on
```

A browser that opts out continues to use RowMend normally; only analytics collection is disabled.

## Reporting guidance

Do not treat raw pageviews or sessions as the number of prospective customers. For product validation, separate:

1. likely human sessions (using Umami's available bot filtering and the acquisition source);
2. demo usage (`is_demo=true`);
3. real-file activation (`dataset_origin=user_file`);
4. completed workflow runs (`workflow_run_completed`, `is_demo=false`);
5. meaningful intent (`founding_pilot_clicked`, `feedback_opened`, and completed Tally submissions).

Umami client-side analytics cannot reliably identify every bot or prove that a local file contains real business data. A `user_file` event means only that a visitor selected a file in their browser.
