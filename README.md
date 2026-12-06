# SonaBuild (SONABUILD)

Global marketing site for **SonaBuild** — logo **SONABUILD**.

**Live domain:** [https://www.sonabuild.com.cn](https://www.sonabuild.com.cn)

**Core design purpose**

1. **Whole-House Building Materials & Project Solutions**
2. **China Project Sourcing Partner**

Operated by **FOSHAN CIJI TECHNOLOGY CO., LTD**.

## What it covers

- Whole-house material programs for residences and developments
- China project sourcing, QC, and export packing
- Flagship stone applications: kitchens, baths, fireplaces, courtyards
- Enquiry form plus WhatsApp / WeChat

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4 + shadcn/ui
- Typography: Cormorant Garamond + DM Sans

## Run locally

```bash
npm install
npm run dev -- --port 3457 --hostname 127.0.0.1
```

Open [http://127.0.0.1:3457](http://127.0.0.1:3457).

## Domain & canonical URL

Default site URL is `https://www.sonabuild.com.cn` (sitemap, robots, Open Graph, JSON-LD).

Override locally if needed:

```bash
NEXT_PUBLIC_SITE_URL=https://www.sonabuild.com.cn
```

### Point the domain at Vercel

The domain and the site are separate: the domain has to point at wherever the site is hosted. Vercel is the recommended host for this Next.js app.

**1. Put the site on Vercel**

1. Open [https://vercel.com](https://vercel.com) and sign in with GitHub or Google.
2. Choose **Add New… → Project** and import this repository.
3. After deploy, open the temporary `xxx.vercel.app` URL and confirm the site loads.
4. In the project, go to **Settings → Domains** and add `www.sonabuild.com.cn`.
5. Copy the DNS record Vercel shows (usually a **CNAME** such as `cname.vercel-dns.com`).

**2. Add the DNS record at the registrar (Aliyun example)**

1. Open the Aliyun domain console: [https://dc.console.aliyun.com](https://dc.console.aliyun.com).
2. Find `sonabuild.com.cn` and open DNS settings.
3. Add a record:

| Host | Type | Value |
|---------|---------|--------|
| `www` | `CNAME` | The value from Vercel (for example `cname.vercel-dns.com`) |

4. Optionally add the apex (`@`) using the record type Vercel shows, so the bare domain also reaches the site.
5. Save, wait from about 10 minutes to a few hours, then open https://www.sonabuild.com.cn.

**Tencent Cloud:** domain console → your domain → DNS → add the same `www` CNAME.  
**Other registrars:** look for DNS settings and add the same record.

**Note:** a `.com.cn` site hosted on a server in mainland China usually needs an ICP filing. Hosting on Vercel (outside mainland China) generally does not, though the site may load more slowly from inside China.

## Brand

- **Logo / short name:** SONABUILD
- **Formal name:** SonaBuild (short: SONABUILD / SONA)
- **Domain:** www.sonabuild.com.cn
- **Pillar 1:** Whole-House Building Materials & Project Solutions
- **Pillar 2:** China Project Sourcing Partner
- **Legal entity:** FOSHAN CIJI TECHNOLOGY CO., LTD

## SEO keyword strategy (not shown as a page section)

Keywords are woven into page copy, metadata, and alt text for search — they are **not** listed as a visible keyword hub on the site.

**Social / visual content matching:** Luxury Home Design · Kitchen Design · Dream Home · Modern Villa · Home Renovation · Custom Cabinets

**Independent-site RFQ / Google SEO:** Building Materials Supplier China · Custom Cabinet Manufacturer · Wholesale Building Materials · Building Materials Sourcing China · Construction Materials Supplier

**Core 15 English keywords** (meta + body matching): Building Materials, Home Renovation, Kitchen Cabinets, Custom Cabinets, Interior Design, Home Remodeling, Building Materials Supplier, Whole House Customization, Construction Materials, Luxury Home Design, Windows and Doors, Home Building Materials, China Building Materials Supplier, One Stop Building Materials, Building Materials Sourcing
