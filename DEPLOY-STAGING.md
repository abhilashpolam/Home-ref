# Staging deployment: new homepage + Veda

**Target:** dev.stagingctrls.com only. Nothing in this pack is for ctrls.com yet.
**Prepared:** 24 Nov 2026

## What's in this pack

| File | What it is |
|---|---|
| `ctrls-homepage-staging.html` | New homepage ("Light Option"), staging-ready. Contains no Veda. |
| `veda.js` | Veda website assistant v0.2 (scripted, "Rack" character). One file, no backend. |
| `README.md` | Veda details: answers, hand-off rules, analytics events, settings. |
| `DEPLOY-STAGING.md` | This note. |

### What was changed in the homepage file for staging (24 Nov 2026)

- All 90 `https://dev.stagingctrls.com/…` links and font paths are now relative (`/…`).
  - All 44 internal pages they point to returned HTTP 200 on staging.
  - The fonts at `/assets/fonts/` load on staging.
- The internal review button ("Show asset slots") and its script are removed.
- `<title>` is set to the current staging homepage title. The SEO plugin can override it.
- **Left as is, on purpose:**
  - **16 links to `https://www.ctrls.com/`** (white papers and two blogs). These pages return 404 on staging, so the links stay on the live site.
  - **15 images from `cdn.stagingctrls.com`.**

---

## Part A: Veda on staging (about 1 hour)

1. Upload `veda.js` to the theme, e.g. `wp-content/themes/<theme>/assets/veda/veda.js`.
2. Load it on every page, in the footer. Add this to the theme's `functions.php`:

```php
add_action('wp_enqueue_scripts', function () {
    wp_enqueue_script(
        'ctrls-veda',
        get_stylesheet_directory_uri() . '/assets/veda/veda.js',
        array(), '0.2', true   // true = load in footer
    );
});
```

3. Leave `siteBase` empty (the default). Links stay relative, so they work on staging and later on ctrls.com unchanged.
4. Check:
   - "Ask Veda" appears bottom-right on all pages.
   - The greeting bubble appears after about 3.5 seconds, once per visit.
   - Source links and "Talk to an expert" open the right staging pages.
5. If Veda also needs to appear on the new homepage template (Part B), that template must call `wp_footer()`, which is what loads Veda.

## Part B: New homepage on staging (about 1–2 days, our estimate, plus testing)

### B1. Back up first
1. Take a full staging backup (files and database) with your usual tool.
2. In WP Admin, duplicate the current homepage (e.g. with "Duplicate Page") and keep the copy as a **draft** named `Home – previous (backup 24-Nov-2026)`.
3. Note which page is set under **Settings → Reading → Your homepage displays**. That's the rollback setting.

### B2. Add a full-width page template
The new homepage has its own menu, footer, CSS and JS, so the template must **not** output the theme's header and footer. It must still call `wp_head()` and `wp_footer()`, so GTM/GA, the SEO plugin, the cookie banner and Veda keep working.

1. Put `ctrls-homepage-staging.html` in the theme, e.g. `wp-content/themes/<theme>/home-ai/ctrls-homepage-staging.html`.
2. Create `page-home-ai.php` in the theme:

```php
<?php
/*
 * Template Name: Home – AI Era (standalone)
 * Outputs the standalone homepage file, wrapped in wp_head()/wp_footer().
 */
$file = get_stylesheet_directory() . '/home-ai/ctrls-homepage-staging.html';
$html = file_get_contents($file);

// Head assets from the file: Typekit link + all <style> blocks
preg_match_all('#<link[^>]+typekit[^>]*>#i', $html, $links);
preg_match_all('#<style\b[^>]*>.*?</style>#is', $html, $styles);
// Body markup + scripts
preg_match('#<body[^>]*>(.*)</body>#is', $html, $body);
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
<?php echo implode("\n", $links[0]); ?>
<?php echo implode("\n", $styles[0]); ?>
</head>
<body <?php body_class('home-ai'); ?>>
<?php if (function_exists('wp_body_open')) wp_body_open(); ?>
<?php echo $body[1]; ?>
<?php wp_footer(); ?>
</body>
</html>
```

3. **CSS clash check:**
   - The homepage's CSS resets margins and padding on every element. It uses common class names such as `.btn`, `.tab`, `.panel`, `.stat` and `.top`.
   - If the theme's stylesheet or scripts load on this template, either side can break the other.
   - The safest fix is to dequeue the theme's own front-end CSS/JS on this template only. Keep the GTM, SEO and cookie scripts. Replace the handles below with your theme's real ones:

```php
add_action('wp_enqueue_scripts', function () {
    if (is_page_template('page-home-ai.php')) {
        wp_dequeue_style('THEME-STYLE-HANDLE');
        wp_dequeue_script('THEME-SCRIPT-HANDLE');
    }
}, 100);
```

4. In the SEO plugin, set the page's meta description. The file's own description is not output by this template. Current text: *"Rated-4 datacenters and GPU cloud, engineered for AI density. 370 MW live, 4 GW+ planned, up to 250 kW per rack across 19 datacenters in 9 Indian markets."*

### B3. Switch the homepage
1. Create a page called **Home** with the template **Home – AI Era (standalone)**. The page content can be empty, because the template ignores it.
2. Go to **Settings → Reading → Homepage**, select the new page, and save.
3. Clear any page and CDN cache.

### B4. Rollback (under 5 minutes)
Go to **Settings → Reading → Homepage**, select the previous homepage again, save, and clear the cache.

## Part C: Test checklist (staging)

- [ ] Desktop: Chrome, Safari, Firefox, Edge
- [ ] Mobile: one iPhone (Safari) and one Android (Chrome). Check the menu, map, sliders, tabs and Veda full-screen.
- [ ] The intro animation and "Skip intro" work, and the hero stats count up
- [ ] All menu, footer and card links open the right staging pages. White paper links open www.ctrls.com, as intended.
- [ ] The "Contact us" CTAs reach the staging contact form, and the form submits
- [ ] GTM/GA4 fires on the new homepage (Tag Assistant). `veda_interaction` events appear in the dataLayer.
- [ ] The cookie banner and other site-wide scripts still appear
- [ ] Nothing from the theme overlaps the page (header, footer, floating buttons)
- [ ] The rollback (B4) has been tried once

## Part D: Open items. These are not needed for staging, but are needed before ctrls.com

**Homepage**
- **Figures sign-off:** 370 MW live, 4 GW+ planned, 19 datacenters, 9 markets, up to 250 kW per rack. These must match Veda and the inner pages.
- **Asset slots:**
  - The hero animation is a coded placeholder (`data-slot="Hero animation…"`).
  - Client logos currently show as text names and need the 11 approved logo files (`data-slot="Client logos…"`).
- **For production:** switch the 15 `cdn.stagingctrls.com` image URLs to the production CDN. The www.ctrls.com links can stay.

**Veda**
- Careers answer wording, from Akshay
- Name check against Yotta's "Ved" assistant
- A privacy-policy line for chat analytics, and the GA4 custom dimensions (see `README.md`)

**Staging content fixes** (Veda already uses the corrected values)
- **Network overview:** Hyderabad shows 4,368 racks; it should be 5,372, as on the Hyderabad page.
- **Colocation page:** "15 data centers"; it should be 19.
- **Homepage Bengaluru card:** links to `/bengaluru/`; it should link to `/data-centers-in-india/bangalore/`.
- **Managed Services:** the PHP warning in the ET CIO banner on mobile (block m23, `render.php` line 214).
