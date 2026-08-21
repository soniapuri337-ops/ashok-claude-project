GITHUB WEB UPLOAD
=================

Select EVERYTHING in this folder and drag it into the GitHub upload page.
There is no .git folder here, so nothing needs to be left out.

Then click "Commit changes".


AFTER UPLOADING, CHECK THREE FILES
----------------------------------

Windows drag and drop sometimes silently skips files whose name starts with a
dot. After the upload finishes, look at your repo and check these three exist:

    .gitignore
    .prettierrc
    .prettierignore

If any of them is missing, create it by hand on GitHub:

  1. Click "Add file", then "Create new file"
  2. Type the filename exactly, including the leading dot
  3. Open the matching .txt copy in this folder and paste its contents in
  4. Commit

The .txt copies are provided for exactly this reason:

    gitignore.txt        ->  .gitignore
    prettierrc.txt       ->  .prettierrc
    prettierignore.txt   ->  .prettierignore

Once the three real dotfiles exist, you can delete the three .txt copies from
the repo. They are only there as a backup.

The most important one is .gitignore. Without it, if you ever run npm install
in this folder and upload again, you would push tens of thousands of
node_modules files into the repo.


THEN DEPLOY
-----------

  1. vercel.com, Add New, Project
  2. Import Git Repository, pick this repo
  3. Framework preset: Vite
     Build command: npm run build
     Output directory: dist
     Install command: npm install
  4. Deploy

Full notes are in DEPLOY.md.


IMPORTANT: DO NOT CHANGE THE BUILD SETTINGS ON VERCEL
-----------------------------------------------------

vercel.json in this repo already tells Vercel everything it needs.

Leave Framework Preset alone. Leave Output Directory EMPTY. Do not type "dist"
anywhere. Just press Deploy.

This is a server rendered app. The build produces no index.html, so pointing
Vercel at "dist" makes every page return 404: NOT_FOUND. That is what the two
files vite.config.ts and vercel.json now prevent.
