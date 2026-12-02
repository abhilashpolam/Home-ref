/*!
 * Veda — CtrlS website assistant (v0.2, scripted, "Rack" character)
 * Answers only from CtrlS website pages. Every factual answer links to its source page.
 *
 * Install: add before </body> on every page (or via GTM / WordPress footer):
 *   <script src="/wp-content/uploads/veda/veda.js" defer><\/script>
 *
 * Optional config (set BEFORE the script tag):
 *   <script>window.VEDA_CONFIG = { contactPath: "/contact-us/", logQuestionText: false };<\/script>
 *
 * Analytics: pushes `veda_interaction` events to window.dataLayer (GTM/GA4). No personal data is collected.
 */
(function () {
  "use strict";
  if (window.__vedaLoaded) return;
  window.__vedaLoaded = true;

  var CFG = Object.assign(
    {
      siteBase: "", // e.g. "https://dev.stagingctrls.com" when Veda runs on another domain (prototypes)
      contactPath: "/contact-us/",
      privacyPath: "/data-privacy-and-protection-policy/",
      logQuestionText: false, // send redacted question text to dataLayer (needs privacy sign-off)
      openContactInNewTab: true,
      zIndex: 2147483000
    },
    window.VEDA_CONFIG || {}
  );

  var BASE = String(CFG.siteBase || "").replace(/\/$/, "");
  var EXTERNAL = !!BASE && BASE.indexOf(location.origin) !== 0;
  function U(path) { return /^https?:/.test(path) ? path : BASE + path; }

  /* ------------------------------------------------------------------ *
   * Source pages (paths are relative, so the same file works on staging
   * and on ctrls.com)
   * ------------------------------------------------------------------ */
  var P = {
    network: ["Our Datacenters", "/data-centers-in-india/"],
    about: ["About CtrlS", "/about/"],
    mumbai: ["Mumbai Datacenter", "/data-centers-in-india/mumbai/"],
    hyderabad: ["Hyderabad Datacenters", "/data-centers-in-india/hyderabad/"],
    chennai: ["Chennai Datacenters", "/data-centers-in-india/chennai/"],
    noida: ["Noida Datacenter", "/data-centers-in-india/noida/"],
    bangalore: ["Bengaluru Datacenter", "/data-centers-in-india/bangalore/"],
    kolkata: ["Kolkata Datacenter", "/data-centers-in-india/kolkata/"],
    edge: ["Edge Datacenters", "/edge-data-centers-india/"],
    hyperscale: ["Hyperscale Datacenters", "/data-centers-in-india/hyperscale/"],
    colo: ["Colocation Services", "/data-centers-in-india/colocation-services/"],
    aicloud: ["AI Cloud Services", "/ai-cloud/"],
    gpuaas: ["GPU as a Service", "/ai-cloud/gpu-as-a-service/"],
    gpupc: ["GPU Private Cloud", "/ai-cloud/gpu-private-cloud/"],
    managed: ["Managed Services", "/managed-services/"],
    network_svc: ["Network Services", "/network-connectivity-services/"],
    cloudconnect: ["Cloud Connect", "/network-connectivity-services/cloud-connect/"],
    esg: ["ESG Initiatives", "/about/esg-sustaiblity-initiatives/"],
    careers: ["Careers", "/about/careers/"]
  };

  /* ------------------------------------------------------------------ *
   * Answers — wording follows staging page copy; figures copied as stated
   * ------------------------------------------------------------------ */
  var A = {
    welcome: {
      text: "Hi, I’m Veda, the CtrlS website assistant. I answer from the pages on this website. What brings you here?",
      chips: ["Datacenter locations", "Colocation", "AI Cloud & GPUs", "Connectivity", "Hyperscale", "Something else"]
    },
    self: {
      text: "I’m Veda, the CtrlS website assistant, not a person. I answer from the pages on this website and link you to the source. For anything specific to your requirement, I can connect you with an expert.",
      chips: ["Datacenter locations", "Colocation", "AI Cloud & GPUs"]
    },
    something_else: { text: "Sure. Type your question below and I’ll look for it on our website." },
    thanks: { text: "You’re welcome. Is there anything else I can help you find?" },

    locations: {
      text: "CtrlS has 19 AI-ready datacenters across India. The main campuses are in Mumbai, Hyderabad, Chennai, Noida, Bengaluru and Kolkata, along with a network of edge datacenters. Which city are you interested in?",
      src: ["about", "network"],
      chips: ["Mumbai", "Hyderabad", "Chennai", "Noida", "Bengaluru", "Kolkata", "Edge datacenters"]
    },
    mumbai: {
      text: "The Mumbai campus has 7 live Rated-4 datacenter buildings, expanding to 12, with 213.8 MW of IT load capacity, scalable up to 700 MW. It has 12,100 racks, expanding to 20,000, and is 23 km from Mumbai International Airport.",
      src: ["mumbai"],
      chips: ["Rack density", "Renewable power"]
    },
    hyderabad: {
      text: "CtrlS Hyderabad has 3 live Rated-4 datacenter buildings with 5,372 racks and 26.4 MW of IT load capacity, increasing by 1.5+ GW. It is 28 km from Rajiv Gandhi International Airport.",
      src: ["hyderabad"],
      chips: ["Rack density", "Other locations"]
    },
    chennai: {
      text: "The Chennai campus has 2 Rated-4 datacenters with 72 MW of IT load capacity and 4,752 racks, served by a 230KV GIS substation. It is 21 km from Chennai International Airport.",
      src: ["chennai"],
      chips: ["Rack density", "Other locations"]
    },
    noida: {
      text: "The Noida datacenter has 8 MW of IT load capacity and 2,000 racks. It is a LEED Platinum-certified facility, 60% powered by solar energy, and 36 km from T3 – Delhi International Airport.",
      src: ["noida"],
      chips: ["Renewable power", "Other locations"]
    },
    bangalore: {
      text: "The Bengaluru datacenter has 1,800 racks and 13 MW of IT load capacity, with 4 dedicated fiber routes. It is 52 km from Kempegowda International Airport.",
      src: ["bangalore"],
      chips: ["Other locations"]
    },
    kolkata: {
      text: "Kolkata is Eastern India’s first Rated-4 facility, with 1,137 racks and 16 MW of IT load capacity, expanding to 60 MW. It is 10 km from Netaji Subhash Chandra Bose International Airport.",
      src: ["kolkata"],
      chips: ["Other locations"]
    },
    edge: {
      text: "CtrlS edge datacenters are in Lucknow, Patna (DC1) and Bhubaneswar, with Patna DC2, Ahmedabad and Kochi listed as upcoming. They are designed for low-latency workloads, closer to your users.",
      src: ["edge"],
      chips: ["Main datacenter locations"]
    },
    density: {
      text: "CtrlS hyperscale facilities support 30 kW racks with traditional cooling, 125 kW per rack with direct liquid cooling (DLC) and 250 kW per tank with immersion cooling, with a 4,000 kg/rack load.",
      src: ["hyperscale"],
      chips: ["Hyperscale", "AI Cloud & GPUs"]
    },
    hyperscale: {
      text: "CtrlS builds 100% customised, built-to-suit hyperscale datacenters, delivered as turnkey projects. We handle the process end to end, from site acquisition and design to power provisioning and long-term operations.",
      src: ["hyperscale"],
      chips: ["Rack density"],
      handoff: "soft"
    },
    colo: {
      text: "CtrlS colocation datacenters are Rated-4 and engineered for 99.995% uptime. They include GPU-optimized zones, liquid cooling and high-density power for AI workloads.",
      src: ["colo"],
      chips: ["Datacenter locations", "Connectivity"],
      handoff: "soft"
    },
    aicloud: {
      text: "CtrlS AI Cloud has three offerings: GPU Private Cloud (dedicated GPU environments for large AI clusters and sensitive data), GPU as a Service (on-demand, consumption-based GPUs) and AI as a Service.",
      src: ["aicloud"],
      chips: ["GPU as a Service", "GPU Private Cloud"]
    },
    gpuaas: {
      text: "GPU as a Service runs on the Accelerated Computing Platform (ACP). You spin up GPU clusters on demand and pay only for what you use, with hourly, monthly or contract-based options. GPU choices include L40S, A100, H100, Gaudi and MI series.",
      src: ["gpuaas"],
      chips: ["GPU Private Cloud"],
      handoff: "soft"
    },
    gpupc: {
      text: "GPU Private Cloud gives you physically dedicated GPU clusters for sensitive, high-volume AI workloads, with data sovereignty and isolation and consistent throughput. GPU types, storage and fabrics can be tailored to your workloads.",
      src: ["gpupc"],
      chips: ["GPU as a Service"],
      handoff: "soft"
    },
    connectivity: {
      text: "CtrlS Connect provides secure, direct connections to cloud providers, network partners and internet exchanges. Services include Cloud Connect, Metro Connect, Campus Connect, IX Connect, Internet Bandwidth and Google VPP.",
      src: ["network_svc"],
      chips: ["Direct cloud connections"]
    },
    cloudconnect: {
      text: "Yes. CtrlS Cloud Connect gives you unified access to AWS, Azure, Oracle and Google Cloud through a single connection, bypassing the public internet.",
      src: ["cloudconnect"],
      chips: ["Connectivity"]
    },
    managed: {
      text: "CtrlS Managed Services are SLA-backed, 24×7 IT operations with 99.995% uptime for critical workloads. They cover Cloud Optimize, Infrastructure as a Service, Security Operations Center (SOC) and Cloud Services.",
      src: ["managed"],
      handoff: "soft"
    },
    sustainability: {
      text: "CtrlS built GreenVolt, a 100 MW solar park across 341 acres near Nagpur that powers the Mumbai DC campus with clean energy. The goal is 100% renewable energy by 2030, and the Noida datacenter is already 60% solar powered.",
      src: ["esg", "noida"]
    },
    customers: {
      text: "CtrlS is a partner to 5 of the world’s top 7 hyperscalers and 60 of the Fortune 500 enterprises, as well as 3 of the top 5 IT companies, 4 of the top 5 telcos and 6 of the 10 leading banks.",
      src: ["about"]
    },
    about: {
      text: "Since 2007, CtrlS has been building secure, scalable and sustainable digital infrastructure. Today it runs 19 AI-ready, Rated-4 datacenters across India.",
      src: ["about"],
      chips: ["Datacenter locations", "Who uses CtrlS?"]
    },
    careers: {
      // PENDING: wording to be confirmed by Akshay
      text: "You’ll find information on working at CtrlS on our Careers page.",
      src: ["careers"]
    },
    competitor: {
      text: "I can only speak about CtrlS, using what’s on this website. I can tell you about our locations, capacity or services.",
      chips: ["Datacenter locations", "Rack density", "Colocation"]
    },

    /* Hand-offs */
    h_price: { text: "Pricing isn’t published on our website, because it depends on your requirement. One of our experts can share a quote.", handoff: "hard", outcome: "handoff_pricing" },
    h_requirement: { text: "That sounds like a specific requirement. The best next step is to speak with one of our experts, who can check capacity and timelines for you.", handoff: "hard", outcome: "handoff_requirement" },
    h_person: { text: "Of course. Our team can help you directly.", handoff: "hard", outcome: "handoff_person" },
    h_support: { text: "I can’t see account or ticket details. Please reach our team through the Contact Us page and they’ll help you.", handoff: "hard", outcome: "handoff_support", cta: "Contact us" },
    notcovered: { text: "I don’t see that on our website. One of our experts can answer it directly.", handoff: "hard", outcome: "not_covered" }
  };

  /* Chip label -> intent */
  var CHIP = {
    "datacenter locations": "locations", "main datacenter locations": "locations", "other locations": "locations",
    "colocation": "colo", "ai cloud & gpus": "aicloud", "connectivity": "connectivity", "hyperscale": "hyperscale",
    "something else": "something_else", "mumbai": "mumbai", "hyderabad": "hyderabad", "chennai": "chennai",
    "noida": "noida", "bengaluru": "bangalore", "kolkata": "kolkata", "edge datacenters": "edge",
    "rack density": "density", "renewable power": "sustainability", "gpu as a service": "gpuaas",
    "gpu private cloud": "gpupc", "direct cloud connections": "cloudconnect", "who uses ctrls?": "customers"
  };

  /* ------------------------------------------------------------------ *
   * Intent matching — ordered; first match wins
   * ------------------------------------------------------------------ */
  var RULES = [
    ["h_person", /\b(talk|speak|chat)\s+(to|with)\s+(a\s+|an\s+|someone|somebody|person|human|sales|expert|team|representative|agent)|\b(real|actual)\s+(person|human)|\bcall\s+me\b|\bcall\s*back\b|\bsales\s*(team|person|rep)\b|\bcontact\s+(sales|someone)\b/],
    ["h_support", /\b(ticket|outage|incident|complaint|escalat\w*|not working|is down|went down|downtime issue|existing customer|our account|billing|invoice)\b/],
    ["h_price", /\b(price|prices|pricing|cost|costs|quote|quotation|rate card|rates|how much|tariff|charges?|discount|budget|inr|rupees?|lakhs?|crores?)\b|₹|\$\s?\d/],
    ["h_requirement", /\b(visit|tour)\b.*\b(dc|datacenters?|data ?cent(er|re)s?|facility|campus)\b|\b\d+(\.\d+)?\s?(mw|kw|racks?|gpus?)\b|\b(requirement|rfp|rfq|rfi|tender|site visit|tour|proposal|poc|proof of concept|onboard)\b|\bwe (need|require|are looking for)\b/],
    ["notcovered", /\b(singapore|thailand|bangkok|malaysia|indonesia|dubai|uae|saudi|usa|united states|america|europe|uk|london|japan|australia|africa)\b/],
    ["competitor", /\b(ntt|sify|stt|st telemedia|nxtra|yotta|equinix|web werks|adani|airtel nxtra|competitor|competition)\b|\b(compare|vs\.?|versus|better than)\b.*\b(others?|them|ntt|sify|yotta|equinix|nxtra)\b/],
    ["careers", /\b(job|jobs|career|careers|hiring|vacanc\w*|openings?|internships?|resume|cv|apply for)\b/],
    ["self", /\b(who|what)\s+(are|r)\s+(you|u)\b|\bare you (a )?(bot|human|ai|real)\b|\bwho is veda\b/],
    ["thanks", /^\s*(thanks|thank you|thx|ty|great|ok|okay|cool|got it)[\s!.]*$/],
    ["welcome", /^\s*(hi|hello|hey|hii+|good (morning|afternoon|evening)|namaste)[\s!.]*$/],
    ["gpuaas", /\bgpu\s*as\s*a\s*service\b|\bgpuaas\b|\b(rent|hire|lease)\w*\b.*\bgpus?\b|\bgpus?\b.*\b(hour|hourly|on[\s-]?demand|pay as)\b|\b(h100|a100|l40s|gaudi|mi300|mi series)s?\b|\bacp\b|accelerated computing/],
    ["gpupc", /\b(private (gpu|ai)? ?cloud|gpu private|dedicated gpu|sovereign\w*)\b/],
    ["density", /\b(density|per rack|kw|liquid|immersion|dlc|cooling|load per rack|floor load)\b/],
    ["hyperscale", /\b(hyperscale\w*|built[\s-]?to[\s-]?suit|bts|turnkey|powered shell)\b/],
    ["edge", /\b(edge|lucknow|patna|ahmedabad|bhubaneswar|kochi|cochin)\b/],
    ["cloudconnect", /\b(aws|amazon web services|azure|microsoft|oracle|google cloud|gcp|cloud connect|direct connect|expressroute|interconnect|multi[\s-]?cloud)\b/],
    ["managed", /\b(managed services?|managed it|soc|security operations|iaas|infrastructure as a service|cloud optimi[sz]e)\b/],
    ["sustainability", /\b(renewable|solar|green|sustainab\w*|carbon|esg|greenvolt|net[\s-]?zero|clean energy)\b/],
    ["customers", /\b(customers?|clients?|who uses|fortune|trusted by|references?|logos?)\b/],
    ["colo", /\b(colocation|colo|co-location|uptime|sla|rack space|cage|99\.99\d*%?)\b/],
    ["connectivity", /\b(network|connectivity|bandwidth|internet exchange|ix|peering|metro connect|campus connect|fiber|fibre|carrier|isps?|vpp)\b/],
    ["aicloud", /\b(gpus?|ai cloud|ai workloads?|inference|training|aiaas|ai as a service|llm|machine learning|ml)\b/],
    ["mumbai", /\b(mumbai|bombay|navi mumbai|mahape)\b/],
    ["hyderabad", /\b(hyderabad|hyd|telangana)\b/],
    ["chennai", /\b(chennai|madras|ambattur)\b/],
    ["noida", /\b(noida|delhi|ncr|gurgaon|gurugram)\b/],
    ["bangalore", /\b(bengaluru|bangalore|blr)\b/],
    ["kolkata", /\b(kolkata|calcutta|west bengal)\b/],
    ["locations", /\b(where|locations?|cities|city|how many (data ?cent(er|re)s|dcs)|presence|footprint|data ?cent(er|re)s)\b/],
    ["about", /\b(about ctrls|about you|company|founded|since when|history|who owns)\b/]
  ];

  function matchIntent(q) {
    var t = (" " + q.toLowerCase().replace(/[’']/g, "'") + " ").replace(/\s+/g, " ");
    for (var i = 0; i < RULES.length; i++) if (RULES[i][1].test(t)) return RULES[i][0];
    return "notcovered";
  }

  /* ------------------------------------------------------------------ *
   * Analytics (dataLayer) — no personal data
   * ------------------------------------------------------------------ */
  function redact(s) {
    return String(s)
      .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, "[email]")
      .replace(/\+?\d[\d\s-]{7,}\d/g, "[number]")
      .slice(0, 200);
  }
  function track(action, intent, extra) {
    try {
      window.dataLayer = window.dataLayer || [];
      var ev = {
        event: "veda_interaction",
        veda_action: action, // open | close | question | chip | source_click | handoff_click
        veda_intent: intent || "",
        veda_outcome: !intent ? "" : (A[intent] && A[intent].outcome) || "answered",
        veda_page: location.pathname
      };
      if (extra) for (var k in extra) ev[k] = extra[k];
      window.dataLayer.push(ev);
    } catch (e) {}
  }

  /* ------------------------------------------------------------------ *
   * UI
   * ------------------------------------------------------------------ */
  var CSS = [
    ":host{all:initial}",
    "*{box-sizing:border-box}",
    ".v{--fg:#46B946;--em:#004641;--oc:#026873;--g1:#EBF0F0;--g2:#D2D9D9;--g5:#535A5A;--g6:#3F4646;font-family:'HelveticaRegular','CtrlSHelvetica','Helvetica Neue',Helvetica,Arial,sans-serif;color:#000;font-size:15px;line-height:1.5}",
    ".h{font-family:'acumin-pro','Acumin Pro',Helvetica,Arial,sans-serif}",
    ".launch{position:fixed;right:24px;bottom:24px;display:flex;align-items:center;gap:12px;background:var(--em);color:#fff;border:0;border-radius:999px;padding:6px 22px 6px 6px;cursor:pointer;box-shadow:0 8px 24px rgba(0,70,65,.35);outline:2px solid #46B946;outline-offset:-2px;font-size:16px;font-weight:700;letter-spacing:.2px;transition:transform .15s}",
    ".launch:hover{transform:translateY(-2px)}",
    ".launch:focus-visible,.x:focus-visible,.chip:focus-visible,.send:focus-visible,.cta:focus-visible,.src:focus-visible,textarea:focus-visible{outline:3px solid var(--fg);outline-offset:2px}",
    ".av{width:40px;height:40px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none;overflow:hidden}",
    ".lav{width:52px;height:52px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none;box-shadow:inset 0 0 0 2px #46B946}",
    ".lav .rk{animation:bob 3s ease-in-out infinite}",
    "@keyframes bob{0%,100%{transform:translateY(1px)}50%{transform:translateY(-3px)}}",
    ".rk .eye{animation:blink 4.5s infinite;transform-box:fill-box;transform-origin:center}",
    "@keyframes blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.15)}}",
    ".rk .led{animation:led 1.6s infinite}.rk .led2{animation:led 1.1s infinite}.rk .led3{animation:led 1.1s .55s infinite}",
    "@keyframes led{0%,100%{opacity:1}50%{opacity:.2}}",
    ".think .led,.think .led2,.think .led3{animation-duration:.35s}",
    ".think .eye{animation:look 1.2s ease-in-out infinite}",
    "@keyframes look{0%,100%{transform:translateX(-1.5px)}50%{transform:translateX(1.5px)}}",
    ".row{display:flex;gap:8px;align-items:flex-end;align-self:flex-start;max-width:94%}",
    ".row .m{max-width:none}",
    ".mini{width:30px;height:30px;border-radius:50%;background:var(--g1);display:grid;place-items:center;flex:none;margin-bottom:2px}",
    ".chips{margin-left:38px}",
    ".greet{position:fixed;right:24px;bottom:96px;max-width:260px;background:#fff;color:#000;border-radius:14px;padding:12px 34px 12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.22);font-size:14px;line-height:1.4;cursor:pointer;display:none;animation:pop .35s ease-out}",
    ".greet b{font-family:'acumin-pro','Acumin Pro',Helvetica,Arial,sans-serif;color:var(--em)}",
    ".greet:after{content:'';position:absolute;right:40px;bottom:-7px;width:14px;height:14px;background:#fff;transform:rotate(45deg)}",
    ".greet.show{display:block}.open .greet{display:none}",
    ".gx{position:absolute;top:6px;right:6px;width:24px;height:24px;border:0;background:transparent;color:var(--g5);font-size:16px;cursor:pointer;border-radius:6px}",
    ".gx:hover{background:var(--g1)}",
    "@keyframes pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
    ".panel{position:fixed;right:24px;bottom:24px;width:390px;max-width:calc(100vw - 32px);height:600px;max-height:calc(100vh - 48px);background:#fff;border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.25);display:none;flex-direction:column;overflow:hidden}",
    ".open .panel{display:flex}.open .launch{display:none}",
    ".top{background:linear-gradient(120deg,var(--em) 0%,var(--oc) 100%);color:#fff;padding:14px 14px 14px 16px;display:flex;align-items:center;gap:12px}",
    ".top .t{flex:1}.top .n{font-size:20px;font-weight:700;line-height:1.1}.top .s{font-size:12.5px;opacity:.85}",
    ".x{background:transparent;border:0;color:#fff;cursor:pointer;width:34px;height:34px;border-radius:8px;font-size:22px;line-height:1}",
    ".x:hover{background:rgba(255,255,255,.12)}",
    ".log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px;background:#fff}",
    ".m{max-width:88%;padding:10px 13px;border-radius:12px;white-space:pre-wrap;word-wrap:break-word}",
    ".bot{background:var(--g1);color:#000;border-top-left-radius:4px;align-self:flex-start}",
    ".me{background:var(--em);color:#fff;border-top-right-radius:4px;align-self:flex-end}",
    ".srcs{display:flex;flex-direction:column;gap:4px;margin-top:8px}",
    ".src{color:var(--oc);font-weight:700;font-size:13.5px;text-decoration:none}",
    ".src:hover{text-decoration:underline}",
    ".cta{display:inline-flex;align-items:center;gap:8px;margin-top:10px;background:var(--fg);color:#fff;text-decoration:none;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.4px;padding:9px 14px;border-radius:2px}",
    ".cta:hover{background:#3ea53e}",
    ".cta.soft{background:transparent;color:var(--em);border:1.5px solid var(--fg)}",
    ".chips{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:100%}",
    ".chip{background:#fff;border:1.5px solid var(--g2);color:var(--em);border-radius:999px;padding:6px 12px;font-size:13.5px;cursor:pointer;font-family:inherit}",
    ".chip:hover{border-color:var(--fg);background:#f3faf3}",
    ".typing{background:var(--g1);border-radius:12px;padding:12px 14px;display:flex;gap:4px}",
    ".typing i{width:6px;height:6px;border-radius:50%;background:var(--g5);animation:b 1s infinite}",
    ".typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}",
    "@keyframes b{0%,60%,100%{opacity:.3}30%{opacity:1}}",
    ".in{border-top:1px solid var(--g2);padding:10px 10px 6px;display:flex;gap:8px;align-items:flex-end}",
    "textarea{flex:1;resize:none;border:1.5px solid var(--g2);border-radius:10px;padding:9px 11px;font:inherit;font-size:14.5px;max-height:96px;min-height:40px}",
    ".send{background:var(--em);border:0;border-radius:10px;width:42px;height:40px;cursor:pointer;display:grid;place-items:center}",
    ".send:disabled{opacity:.4;cursor:default}",
    ".foot{font-size:11.5px;color:var(--g5);padding:0 14px 10px}",
    ".foot a{color:var(--g5)}",
    "@media (max-width:480px){.panel{right:0;bottom:0;width:100vw;max-width:100vw;height:100%;max-height:100%;border-radius:0}.launch{right:16px;bottom:16px}.greet{right:16px;bottom:84px}}",
    "@media (prefers-reduced-motion:reduce){.typing i,.rk *,.lav .rk,.greet{animation:none!important}.launch{transition:none}}"
  ].join("");

  // Avatar: stepped-bars motif from the CtrlS visual language (not the logo)
  // Veda's character: "Rack", a friendly server cabinet with LED eyes (original artwork, not the CtrlS logo)
  function RACK(w, extra) {
    return '<svg class="rk ' + (extra || "") + '" width="' + w + '" height="' + Math.round(w * 1.25) + '" viewBox="0 0 64 80" aria-hidden="true">' +
      '<line x1="32" y1="6" x2="32" y2="13" stroke="#004641" stroke-width="2.5" stroke-linecap="round"/>' +
      '<circle class="led" cx="32" cy="5" r="4" fill="#46B946"/>' +
      '<rect x="8" y="12" width="48" height="64" rx="9" fill="#004641"/>' +
      '<rect x="8" y="12" width="7" height="64" rx="3" fill="#0B5A54"/>' +
      '<rect x="15" y="18" width="35" height="24" rx="5" fill="#0B2E2B"/>' +
      '<rect class="eye" x="23" y="24" width="6" height="9" rx="3" fill="#46B946"/>' +
      '<rect class="eye" x="36" y="24" width="6" height="9" rx="3" fill="#46B946"/>' +
      '<path d="M27 37 Q32.5 41 38 37" stroke="#5BC791" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<rect x="15" y="47" width="35" height="6" rx="2" fill="#026873"/>' +
      '<rect x="15" y="56" width="35" height="6" rx="2" fill="#026873"/>' +
      '<rect x="15" y="65" width="35" height="6" rx="2" fill="#026873"/>' +
      '<circle class="led2" cx="45" cy="50" r="1.6" fill="#46B946"/>' +
      '<circle cx="45" cy="59" r="1.6" fill="#5BC791"/>' +
      '<circle class="led3" cx="45" cy="68" r="1.6" fill="#46B946"/>' +
      '<rect x="15" y="76" width="9" height="3" rx="1.5" fill="#0B2E2B"/><rect x="41" y="76" width="9" height="3" rx="1.5" fill="#0B2E2B"/>' +
      "</svg>";
  }

  var SEND = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 21 3l-8.5 18-2-7.5L3 11.5z" fill="#fff"/></svg>';
  var ARROW = '<svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true"><path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>';

  var host, root, wrap, log, ta, sendBtn, greet, busy = false;
  var STORE = "veda_session_v1";
  var state = { open: false, msgs: [] };

  function save() {
    try { sessionStorage.setItem(STORE, JSON.stringify({ open: state.open, msgs: state.msgs.slice(-40) })); } catch (e) {}
  }
  function load() {
    try { var s = JSON.parse(sessionStorage.getItem(STORE) || "null"); if (s && s.msgs) state = s; } catch (e) {}
  }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  function build() {
    host = document.createElement("div");
    host.id = "ctrls-veda";
    host.style.cssText = "position:relative;z-index:" + CFG.zIndex;
    document.body.appendChild(host);
    root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
    var style = el("style"); style.textContent = CSS; root.appendChild(style);

    wrap = el("div", "v");
    var launch = el("button", "launch h", '<span class="lav">' + RACK(35) + "</span>Ask Veda");
    launch.setAttribute("aria-label", "Open Veda, the CtrlS website assistant");
    launch.onclick = function () { setOpen(true); };

    var panel = el("div", "panel");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Veda, CtrlS website assistant");
    var top = el("div", "top",
      '<span class="av">' + RACK(24) + '</span><div class="t"><div class="n h">Veda</div><div class="s">CtrlS website assistant</div></div>');
    var x = el("button", "x", "&times;");
    x.setAttribute("aria-label", "Close Veda");
    x.onclick = function () { setOpen(false); };
    top.appendChild(x);

    log = el("div", "log");
    log.setAttribute("aria-live", "polite");

    var inp = el("div", "in");
    ta = el("textarea");
    ta.rows = 1;
    ta.placeholder = "Ask about locations, capacity, services…";
    ta.setAttribute("aria-label", "Type your question");
    ta.maxLength = 300;
    sendBtn = el("button", "send", SEND);
    sendBtn.setAttribute("aria-label", "Send");
    sendBtn.disabled = true;
    ta.oninput = function () {
      sendBtn.disabled = !ta.value.trim();
      ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 96) + "px";
    };
    ta.onkeydown = function (e) {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); }
    };
    sendBtn.onclick = submit;
    inp.appendChild(ta); inp.appendChild(sendBtn);

    var foot = el("div", "foot",
      'Veda answers only from this website and may not cover everything. <a href="' + esc(U(CFG.privacyPath)) + '"' + (EXTERNAL ? ' target="_blank" rel="noopener"' : "") + '>Privacy Policy</a>');

    panel.appendChild(top); panel.appendChild(log); panel.appendChild(inp); panel.appendChild(foot);
    greet = el("div", "greet", '<b>Hi, I’m Veda.</b><br>Ask me about CtrlS datacenters, AI cloud or connectivity.');
    greet.setAttribute("role", "status");
    var gx = el("button", "gx", "&times;");
    gx.setAttribute("aria-label", "Dismiss");
    gx.onclick = function (e) { e.stopPropagation(); greet.classList.remove("show"); track("greet_dismiss"); };
    greet.appendChild(gx);
    greet.onclick = function () { setOpen(true); };
    wrap.appendChild(greet); wrap.appendChild(launch); wrap.appendChild(panel);
    root.appendChild(wrap);

    wrap.addEventListener("keydown", function (e) { if (e.key === "Escape" && state.open) setOpen(false); });
  }

  function setOpen(o) {
    state.open = o;
    wrap.classList.toggle("open", o);
    if (o) {
      if (greet) greet.classList.remove("show");
      if (!state.msgs.length) respond("welcome", true);
      setTimeout(function () { ta.focus(); }, 50);
      track("open");
    } else {
      track("close");
      var l = root.querySelector(".launch"); if (l) l.focus();
    }
    save();
  }

  function scroll() { log.scrollTop = log.scrollHeight; }

  function renderMsg(m) {
    if (m.who === "me") {
      log.appendChild(el("div", "m me", esc(m.text)));
      return;
    }
    var a = A[m.intent];
    if (!a) return;
    var b = el("div", "m bot");
    b.appendChild(document.createTextNode(a.text));
    if (a.src && a.src.length) {
      var s = el("div", "srcs");
      a.src.forEach(function (k) {
        var p = P[k];
        var link = el("a", "src", esc(p[0]) + " " + ARROW);
        link.href = U(p[1]);
        if (EXTERNAL) { link.target = "_blank"; link.rel = "noopener"; }
        link.onclick = function () { track("source_click", m.intent, { veda_source: p[1] }); };
        s.appendChild(link);
      });
      b.appendChild(s);
    }
    if (a.handoff) {
      var c = el("a", "cta" + (a.handoff === "soft" ? " soft" : ""), esc(a.cta || "Talk to an expert") + " " + ARROW);
      c.href = U(CFG.contactPath);
      if (CFG.openContactInNewTab) { c.target = "_blank"; c.rel = "noopener"; }
      c.onclick = function () { track("handoff_click", m.intent); };
      b.appendChild(el("br"));
      b.appendChild(c);
    }
    var row = el("div", "row");
    row.appendChild(el("span", "mini", RACK(18)));
    row.appendChild(b);
    log.appendChild(row);
    if (m.last && a.chips) {
      var ch = el("div", "chips");
      a.chips.forEach(function (label) {
        var btn = el("button", "chip", esc(label));
        btn.onclick = function () { ask(label, CHIP[label.toLowerCase()]); };
        ch.appendChild(btn);
      });
      log.appendChild(ch);
    }
  }

  function renderAll() {
    log.innerHTML = "";
    state.msgs.forEach(function (m, i) { m.last = i === state.msgs.length - 1; renderMsg(m); });
    scroll();
  }

  function respond(intent, instant) {
    var go = function () {
      state.msgs.push({ who: "bot", intent: intent });
      renderAll(); save(); busy = false;
    };
    if (instant) return go();
    busy = true;
    var t = el("div", "row");
    t.appendChild(el("span", "mini", RACK(18, "think")));
    t.appendChild(el("div", "typing", "<i></i><i></i><i></i>"));
    t.setAttribute("aria-label", "Veda is typing");
    log.appendChild(t); scroll();
    setTimeout(go, 750);
  }

  function ask(text, forcedIntent) {
    if (busy) return;
    var intent = forcedIntent || matchIntent(text);
    state.msgs.push({ who: "me", text: text });
    renderAll();
    track(forcedIntent ? "chip" : "question", intent, CFG.logQuestionText && !forcedIntent ? { veda_question: redact(text) } : null);
    respond(intent);
  }

  function submit() {
    var q = ta.value.trim();
    if (!q || busy) return;
    ta.value = ""; ta.style.height = "auto"; sendBtn.disabled = true;
    ask(q);
  }

  function init() {
    load();
    build();
    renderAll();
    if (state.open) wrap.classList.add("open");
    var greeted = false;
    try { greeted = sessionStorage.getItem("veda_greeted") === "1"; } catch (e) {}
    if (!state.open && !greeted && CFG.greeting !== false) {
      setTimeout(function () {
        if (state.open) return;
        greet.classList.add("show");
        try { sessionStorage.setItem("veda_greeted", "1"); } catch (e) {}
        track("greet_show");
      }, CFG.greetingDelayMs || 3500);
    }
    // Expose a tiny API for testing / GTM triggers
    window.Veda = {
      open: function () { setOpen(true); },
      close: function () { setOpen(false); },
      ask: function (q) { if (!state.open) setOpen(true); ask(q); },
      reset: function () { state = { open: state.open, msgs: [] }; save(); renderAll(); if (state.open) respond("welcome", true); },
      match: matchIntent
    };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
