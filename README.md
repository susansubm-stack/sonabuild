# SonaBuild (SONABUILD)

Global marketing site for **SonaBuild** — logo **SONABUILD**.

**Live domain:** [https://www.sonabuild.com.cn](https://www.sonabuild.com.cn)

**Core design purpose**

1. **Whole-House Building Materials & Project Solutions**（全屋建材与工程解决方案）
2. **China Project Sourcing Partner**（中国项目采购合作伙伴）

Operated by **FOSHAN CIJI TECHNOLOGY CO., LTD**. Chinese verbal names: **豪诺** / **苏娜**.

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

### 域名解析（小白步骤 · 推荐 Vercel）

域名和网站是两件事：域名要「指向」真正跑网站的地方。推荐用 **Vercel**（免费、专为 Next.js）。

**第一步：把网站放到 Vercel**

1. 打开 [https://vercel.com](https://vercel.com)，用 GitHub / Google 注册登录  
2. 点 **Add New… → Project**，导入本仓库（或把代码推到 GitHub 再导入）  
3. 部署成功后会得到类似 `xxx.vercel.app` 的临时网址——先能打开就说明网站已上线  
4. 进入该项目 → **Settings → Domains** → 添加 `www.sonabuild.com.cn`  
5. 页面会显示要加的 DNS 记录（常见是 **CNAME**，值类似 `cname.vercel-dns.com`）——**复制这一行，下一步要用**

**第二步：在买域名的地方改解析（以阿里云为例）**

1. 登录 [https://dc.console.aliyun.com](https://dc.console.aliyun.com)（阿里云域名控制台）  
2. 找到 `sonabuild.com.cn` → 点 **解析** / **解析设置**  
3. 点 **添加记录**，填：

| 主机记录 | 记录类型 | 记录值 |
|---------|---------|--------|
| `www` | `CNAME` | Vercel 给你的值（如 `cname.vercel-dns.com`） |

4. 再加一条（可选，让不带 www 也能进站）：主机记录 `@`，按 Vercel  Domains 页面提示填（可能是 A 记录或他们要求的值）  
5. 保存，等 **10 分钟～几小时**，再访问 https://www.sonabuild.com.cn  

**腾讯云：** 域名控制台 → 我的域名 → 解析 → 同样加 `www` 的 CNAME。  
**其他注册商：** 找「DNS / 域名解析 / 解析设置」，规则一样。

**注意：** 服务器若在中国大陆，`.com.cn` 通常要先 **ICP 备案**；用 Vercel（海外）一般可不备案，国内打开可能稍慢。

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
