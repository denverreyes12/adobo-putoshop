# Putting Adobo PutoShop on GitHub

This guide uploads the project to GitHub and publishes it as a free website with
**GitHub Pages**, so anyone can open it on a phone, tablet or computer.

You already have Git installed, and your Git name and email are set up, so you can
skip any "install Git" steps you find elsewhere.

---

## Step 0 — Shrink the tutorial video first (required)

GitHub refuses any file over **100 MB**. `public/assets/tutorial/tutorial-video/tutorial.mp4`
is about **1 GB**, so the upload will fail until it is smaller.

A 9-minute screen recording looks fine at about 60–90 MB. The easiest free tool is
**HandBrake** (handbrake.fr):

1. Open HandBrake and drag in `tutorial.mp4`.
2. Preset: **General → Fast 1080p30**.
3. On the **Video** tab, choose **Avg Bitrate**, type `1200` (kbps), and tick **2-pass encoding**.
4. Save it as `tutorial.mp4` somewhere else (for example your Desktop).
5. Check that the new file is under 100 MB (right-click → Properties). If it is still too big, try `1000`.
6. Replace the old file in `public/assets/tutorial/tutorial-video/` with the new one.
   Keep the name `tutorial.mp4`, and the subtitles keep working.

> Keep a backup of the original 1 GB file outside the project folder.

---

## Step 1 — Create a GitHub account and an empty repository

1. Sign up or sign in at github.com.
2. Click **+** (top right) → **New repository**.
3. Repository name: `adobo-putoshop`.
4. Choose **Public**. GitHub Pages is free for public repositories.
5. **Do not** tick "Add a README", ".gitignore" or "license". The project already has them,
   and an extra first commit on GitHub makes the first push fail.
6. Click **Create repository**. Keep that page open: it shows your repository's address,
   which looks like `https://github.com/YOUR-USERNAME/adobo-putoshop.git`.

---

## Step 2 — Turn the project folder into a Git repository

Open **PowerShell** in the project folder (in File Explorer, open the folder, click the
address bar, type `powershell` and press Enter). Then run these one at a time:

```powershell
git init -b main
```

```powershell
git add .
```

Check what will be uploaded before you commit. You should **not** see `node_modules` or `dist`
(the `.gitignore` file leaves them out):

```powershell
git status
```

> `Video-Tutorial-Script.docx` will be included. If you don't want your script to be public,
> run `git rm --cached Video-Tutorial-Script.docx` and add the line `Video-Tutorial-Script.docx`
> to `.gitignore`.

Save this first version:

```powershell
git commit -m "First version of Adobo PutoShop"
```

---

## Step 3 — Connect the folder to GitHub and upload

Replace `YOUR-USERNAME` with your GitHub username:

```powershell
git remote add origin https://github.com/YOUR-USERNAME/adobo-putoshop.git
```

```powershell
git push -u origin main
```

The first time, a window opens asking you to sign in to GitHub. Choose **Sign in with your
browser** and approve it. Git remembers this, so you won't be asked again.

The upload takes a few minutes because of the videos. When it finishes, refresh the GitHub
page and your files are there.

---

## Step 4 — Publish the website (GitHub Pages)

The project already includes `.github/workflows/deploy.yml`, which builds the site and
publishes it automatically. You only switch it on once:

1. On your repository page, open **Settings** → **Pages** (left menu).
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab. A run called **Deploy to GitHub Pages** appears. If none is
   running, click it and press **Run workflow**.
4. Wait for the green check (about 1–2 minutes).
5. Your site is live at:

   `https://YOUR-USERNAME.github.io/adobo-putoshop/`

Open that link on your phone to try the mobile layout.

---

## Step 5 — Uploading changes later

Each time you change something, run these three commands in the project folder:

```powershell
git add .
```

```powershell
git commit -m "Describe what you changed"
```

```powershell
git push
```

The website updates on its own about a minute after each push.

---

## Working with your partner

To let Jhayciel upload changes too: **Settings → Collaborators → Add people**, then enter
their GitHub username. They copy the project once with:

```powershell
git clone https://github.com/YOUR-USERNAME/adobo-putoshop.git
```

Then they run `npm install` once, and `npm run dev` to work on it. Before starting work each
time, run `git pull` to get the other person's latest changes.

---

## If something goes wrong

| Message | What it means and what to do |
| --- | --- |
| `File ... is 1024.00 MB; this exceeds GitHub's file size limit of 100.00 MB` | The video wasn't shrunk, or the old one was committed first. Do Step 0, then run `git rm --cached public/assets/tutorial/tutorial-video/tutorial.mp4`, `git add .`, `git commit --amend --no-edit` and push again. |
| `remote origin already exists` | You already connected it. To fix a typo, run `git remote set-url origin https://github.com/YOUR-USERNAME/adobo-putoshop.git`. |
| `failed to push some refs` / `rejected` | GitHub has a commit you don't have (for example a README added on the website). Run `git pull --rebase origin main`, then `git push`. |
| The site shows a blank page | Check the **Actions** tab for a red ✗ and open it to see the error. Make sure **Settings → Pages → Source** is **GitHub Actions**. |
| The video doesn't play on the live site | Check that the shrunk `tutorial.mp4` was pushed: open it in the repository's file list on GitHub. |
