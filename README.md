# Veda v0.1 — CtrlS website assistant (scripted)

One file, `veda.js`. No server, no database, and nothing to install on WordPress except this file. Paths are relative, so the same file works on **dev.stagingctrls.com** and later on **ctrls.com**.

## 1. Install (developer, ~5 minutes)

1. Upload `veda.js` to the site, e.g. `/wp-content/uploads/veda/veda.js`.
2. Add this before `</body>` on every page (theme footer, a footer-scripts plugin, or a GTM Custom HTML tag):

```html
<script src="/wp-content/uploads/veda/veda.js" defer></script>
```

Optional settings go **before** that tag:

```html
<script>
  window.VEDA_CONFIG = {
    siteBase: "",          // leave empty on the CtrlS site; set "https://dev.stagingctrls.com" when Veda runs on another domain (e.g. prototypes)
    contactPath: "/contact-us/",                         // "Talk to an expert" target
    privacyPath: "/data-privacy-and-protection-policy/", // footer link
    openContactInNewTab: true,
    logQuestionText: false  // true = also send the typed question (emails/phones removed) to GA4. Needs privacy sign-off first.
  };
</script>
```

**How it fits with the site:**
- It runs in its own Shadow DOM, so the theme CSS and Veda's CSS can't affect each other.
- It uses the fonts the page already loads: Acumin Pro for headings and HelveticaRegular for body text.
- It adds no cookies. The chat is kept in `sessionStorage`, so it survives page changes within a visit and clears when the tab closes.
- Tested on the staging homepage, injected in a browser, on 24 Nov 2026.

## 2. What Veda answers (core pages only)

| Topic | Example question | Source page |
|---|---|---|
| Locations / count (19) | How many datacenters do you have? | /about/, /data-centers-in-india/ |
| Mumbai | How far is the Mumbai DC from the airport? | /data-centers-in-india/mumbai/ |
| Hyderabad (5,372 racks) | Tell me about Hyderabad | /data-centers-in-india/hyderabad/ |
| Chennai | Do you have a datacenter in Chennai? | /data-centers-in-india/chennai/ |
| Noida | Noida datacenter capacity | /data-centers-in-india/noida/ |
| Bengaluru | Bangalore DC | /data-centers-in-india/bangalore/ |
| Kolkata | Kolkata datacenter capacity | /data-centers-in-india/kolkata/ |
| Edge | Where are your edge datacenters? | /edge-data-centers-india/ |
| Rack density / cooling | Do you offer liquid cooling? | /data-centers-in-india/hyperscale/ |
| Hyperscale | Do you build to suit? | /data-centers-in-india/hyperscale/ |
| Colocation / uptime | What uptime do you guarantee? | /data-centers-in-india/colocation-services/ |
| AI Cloud | Tell me about your AI cloud | /ai-cloud/ |
| GPU as a Service | Can I rent GPUs by the hour? | /ai-cloud/gpu-as-a-service/ |
| GPU Private Cloud | What is GPU private cloud? | /ai-cloud/gpu-private-cloud/ |
| Connectivity | Internet exchange access | /network-connectivity-services/ |
| Cloud Connect | Do you connect directly to AWS or Azure? | /network-connectivity-services/cloud-connect/ |
| Managed Services | Do you have a SOC? | /managed-services/ |
| Sustainability | Is your power renewable? | /about/esg-sustaiblity-initiatives/, Noida page |
| Customers | Who are your customers? | /about/ |
| About | When was CtrlS founded? | /about/ |
| Careers ⚠ | Are you hiring? | /about/careers/ (**wording pending Akshay**) |

**Checks on 24 Nov 2026:**
- Every number in every answer was matched against the text of its linked staging page.
- Every source link and /contact-us/ returned HTTP 200.

## 3. Hand-offs → "Talk to an expert" (/contact-us/, new tab)

| Trigger | Example | Veda says |
|---|---|---|
| 1. Price, quote, rates | What does a rack in Mumbai cost? | Pricing isn't published… an expert can share a quote. |
| 2. Stated requirement, site visit, RFP | We need 2 MW by Q3 · Can I visit your Mumbai datacenter? | Sounds like a specific requirement… |
| 3. Not covered by the site (incl. other countries) | Do you have a DC in Singapore? | I don't see that on our website… |
| (a) Asks for a person | Can I speak to someone? | Of course. Our team can help you directly. |
| Existing customer / support | Our server is down | I can't see account or ticket details… (button: Contact us) |

- Competitor comparisons (NTT, Sify, Yotta, etc.) get a polite decline, with buttons that point the visitor back to CtrlS topics.
- Some product answers (GPUaaS, GPU Private Cloud, Colocation, Hyperscale, Managed Services) also show a lighter, outlined "Talk to an expert" button.
- Veda never asks for a name, email or phone number.

## 4. Analytics (for the Excel insights report)

Each interaction pushes this to `window.dataLayer`:

```
event: "veda_interaction"
veda_action:  open | close | question | chip | source_click | handoff_click
veda_intent:  e.g. mumbai, gpuaas, h_price, notcovered
veda_outcome: answered | handoff_pricing | handoff_requirement | handoff_person | handoff_support | not_covered
veda_page:    page path the visitor was on
veda_source:  (source_click only) page clicked
veda_question:(only if logQuestionText = true) redacted question text
```

**GTM setup:**
1. Create a Custom Event trigger on `veda_interaction`.
2. Create a GA4 event tag that maps the fields above as event parameters.
3. Register `veda_intent` and `veda_outcome` as custom dimensions in GA4.

Each week, export from GA4 to build the Excel workbook. The `not_covered` questions are your list of content gaps. They are only visible as text if `logQuestionText` is turned on after privacy sign-off; otherwise you see counts only.

## 5. Fix on the site before or with launch

- **Network overview page:** Hyderabad shows 4,368 racks. Veda uses 5,372, from the Hyderabad page.
- **Colocation page:** says "15 data centers with 275 MW". Veda uses 19, from About.
- **Homepage Bengaluru card:** links to `/bengaluru/`. Veda links to `/bangalore/`.
- **Managed Services page:** the PHP warning shows as the mobile button label in the ET CIO report banner (block m23, `render.php` line 214).

## 6. Updating answers

- All answer text lives in the `A` object near the top of `veda.js`.
- Question matching rules are in `RULES`. They are checked in order and the first match wins.
- If a page's figures change, update the matching answer in the same release.
