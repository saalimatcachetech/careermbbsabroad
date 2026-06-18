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

Primary hosting is **Netlify**. Use GitHub as a code backup.

### One-time setup (30 seconds)

1. Open: https://github.com/login/device
2. Sign in as **saalimatcachetech**
3. Enter the code shown when you run:

```bash
gh auth login --git-protocol ssh --web
```

4. Push to GitHub:

```bash
cd /home/saalim/Documents/careermbbs-abroad
./backup-to-github.sh
```

Your backup will live at: **https://github.com/saalimatcachetech/careermbbsabroad**

## Contact on site

- Phone: +91 92208 76980 / +91 92208 77420
- YouTube: [@Careermbbsabroad](https://www.youtube.com/@Careermbbsabroad-t5g/shorts)
- Instagram: [@careermbbsabroad](https://www.instagram.com/careermbbsabroad/)
