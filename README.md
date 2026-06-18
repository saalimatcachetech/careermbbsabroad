# Career MBBS Abroad — Website Backup

Static website for [Career MBBS Abroad](https://careermbbsabroad.netlify.app) — MBBS abroad consultancy for Indian students.

## Live site

**Production (Netlify):** https://careermbbsabroad.netlify.app

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure |
| `styles.css` | All styling |
| `script.js` | Interactivity & dynamic content |

## Deploy to Netlify (primary hosting)

```bash
npx netlify-cli deploy --prod --dir .
```

Or run: `./deploy.sh`

## GitHub backup

Primary hosting is Netlify. Source code is backed up to GitHub:

**https://github.com/saalimatcachetech/careermbbsabroad**

### Push updates to GitHub

```bash
./backup-to-github.sh
```

First time only — authorize GitHub CLI:

```bash
gh auth login --git-protocol ssh --web
```

## Contact on site

- Phone: +91 92208 76980 / +91 92208 77420
- YouTube: [@Careermbbsabroad](https://www.youtube.com/@Careermbbsabroad-t5g/shorts)
- Instagram: [@careermbbsabroad](https://www.instagram.com/careermbbsabroad/)
