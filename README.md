# ENGL 4P71 — Pollution Is Colonialism Worksheet Hub

Static site for worksheets based on Max Liboiron's *Pollution Is Colonialism*.

## What to upload when you get a domain / host

Upload **this entire folder** (`brock-eng4p51-site`) as the site root (or zip it and upload the contents). See `HOSTING.txt` for the full file list.

| File / folder | Role |
|---------------|------|
| `index.html` | Home |
| `worksheets.html` | Chapter blurbs + worksheet links |
| `community.html` | Community board |
| `credits.html` | Credits |
| `styles.css` | Styles |
| `script.js` | Community page script |
| `worksheets/` | **PDFs** used by Chapter 1 & 2 buttons |

## Put PDFs in the project before you host

The HTML expects these exact names inside `worksheets/`:

- `worksheets/chapter1-worksheet.pdf`
- `worksheets/chapter2-worksheet.pdf`

**Windows:** double-click `copy-worksheets-into-project.bat` (it tries common filenames in your Downloads folder). If a copy fails, rename your PDFs in Downloads to match what the batch file uses, or copy them manually into `worksheets\` with the two names above.

If you deploy with **Git**, commit the PDFs too — otherwise the live site will 404 those files.

## Run locally

From this folder:

```powershell
npx serve . -l 8000
```

Open <http://localhost:8000>

(Python works too if installed: `python -m http.server 8000`.)

## Share with Cloudflare Tunnel (optional)

1. Start the local server (`npx serve . -l 8000`).
2. Run:

```powershell
cloudflared tunnel --url http://localhost:8000
```

## Community board

Posts are stored in each visitor's browser (`localStorage`), not on a server. For a shared forum across devices, you would add a backend (e.g. Supabase, Firebase).

---

## Host with GitHub + GitHub Pages (step by step)

**You choose the repo name** when you create it (e.g. `pollution-worksheet-hub`). Your site URL will be `https://YOUR_USERNAME.github.io/REPO_NAME/` unless you add a custom domain later.

### 0. Prep

- Put your PDFs in `worksheets/chapter1-worksheet.pdf` and `chapter2-worksheet.pdf` (so links work online).
- Install **Git** for Windows if you do not have it: [https://git-scm.com/download/win](https://git-scm.com/download/win)

### 1. Create an empty repo on GitHub

1. Log in at [github.com](https://github.com).
2. Click **+** → **New repository**.
3. **Repository name:** pick anything (e.g. `engl4p71-site`).
4. Leave **Public** (GitHub Pages on free accounts is simplest with public repos).
5. Do **not** add a README, `.gitignore`, or license (you already have files locally).
6. Click **Create repository**.

Copy the repo URL GitHub shows (HTTPS), e.g. `https://github.com/YOUR_USERNAME/engl4p71-site.git`.

### 2. Open a terminal in your project folder

```powershell
cd "C:\Users\tatyt\.cursor\projects\empty-window\brock-eng4p51-site"
```

### 3. Initialize Git and make the first commit

```powershell
git init
git add .
git status
```

Confirm `worksheets/*.pdf` appear under “new file” if you want them online.

```powershell
git commit -m "Initial site: ENGL 4P71 worksheet hub"
```

### 4. Connect GitHub and push

Use **your** repo URL from step 1:

```powershell
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

If Git asks you to log in, use a **Personal Access Token** as the password (GitHub no longer accepts account passwords for HTTPS). Create one under: GitHub → **Settings** → **Developer settings** → **Personal access tokens**.

### 5. Turn on GitHub Pages

1. On GitHub, open your repo → **Settings** → **Pages** (left sidebar).
2. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
3. **Branch:** `main`, folder **`/ (root)`** → **Save**.

After a minute or two, the site is at:

`https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

### 6. Check the Worksheets links

Open the Worksheets page on the live URL and test Chapter 1 / 2. If you get 404 on PDFs, they were not committed—run `git add worksheets`, `git commit`, `git push` again.

### Optional: custom domain later

In the same **Pages** settings, add your domain and follow GitHub’s DNS instructions at your registrar.
