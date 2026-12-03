# Putting lhutnikapp.cz online (free hosting on GitHub Pages)

The site is a single file (`index.html`) plus `CNAME` (which already says `lhutnikapp.cz`). Hosting on GitHub Pages costs
nothing; the only cost is the domain (about 150–300 Kč a year).

## 1. Buy the domain (you)
1. Go to a Czech registrar: WEDOS, Forpsi or Active24.
2. Search for **lhutnikapp.cz**, buy it for 1 year. Skip the extras (hosting, web builder, e-mail packages).

## 2. Make the GitHub repository (you, 1 minute)
1. github.com → **New repository**.
2. Name: `lhutnik-web`. Visibility: **Public** (free Pages needs public; nothing secret is in the site).
3. Don't add a README or licence. Press **Create repository**.

## 3. Upload the site (one command, or ask JARVIS / Claude to do it)
```bash
cd ~/Desktop/Projects/lhutnik-web && git remote add origin https://github.com/MrAnt0n/lhutnik-web.git && git push -u origin main
```

## 4. Switch on Pages
1. In the repository: **Settings → Pages**.
2. Source: **Deploy from a branch**, branch **main**, folder **/ (root)**, Save.
3. Custom domain: `lhutnikapp.cz` (it's filled in from the CNAME file). Save.

## 5. Point the domain at GitHub (at the registrar, DNS settings)
Delete the registrar's default A/AAAA records for `lhutnikapp.cz`, then add:

| Type  | Name | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| AAAA  | @    | 2606:50c0:8000::153 |
| AAAA  | @    | 2606:50c0:8001::153 |
| AAAA  | @    | 2606:50c0:8002::153 |
| AAAA  | @    | 2606:50c0:8003::153 |
| CNAME | www  | mrant0n.github.io. |

## 6. Wait, then lock it
1. DNS takes from a few minutes to a few hours. Settings → Pages shows a green "DNS check successful".
2. Tick **Enforce HTTPS** (it appears once GitHub has issued the certificate, up to an hour).
3. Open https://lhutnikapp.cz on your phone and computer.

## 7. Nice to have
- **A company e-mail**: most registrars forward `info@lhutnikapp.cz` to your own inbox for free. Then the contact
  links can use that instead of your personal addresses.
- **Google**: search.google.com/search-console → add `lhutnikapp.cz` → verify with a DNS TXT record → it gets indexed sooner.
- **JARVIS**: tell him "my business website is https://lhutnikapp.cz" so it goes into the LinkedIn notes.

## Changing the site later
Edit `index.html`, then:
```bash
cd ~/Desktop/Projects/lhutnik-web && git commit -am "Update" && git push
```
It's live about a minute later.
