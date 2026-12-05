
# Photo Feed

A full-stack photo feed where users can upload an image with a caption and browse posts.

## Features

- React and Vite frontend with a feed and upload form
- Express API for creating and listing posts
- MongoDB for post metadata
- ImageKit for uploaded image storage

## Run locally

Requirements: Node.js and npm, a MongoDB database, and an ImageKit account.

1. Install dependencies:

   ```powershell
   npm ci --prefix bc
   npm ci --prefix frontend
   ```

2. Create the backend environment file and add your own credentials:

   ```powershell
   Copy-Item bc\.env.example bc\.env
   ```

   Set `MONGODB_URI` and `IMAGEKIT_PRIVATE_KEY` in `bc\.env`. Do not commit this file.

3. In one terminal, start the API:

   ```powershell
   npm start --prefix bc
   ```

4. In another terminal, start the frontend:

   ```powershell
   npm run dev --prefix frontend
   ```

   Open the local URL printed by Vite (usually `http://localhost:5173`).

## Environment variables

### Backend (`bc/.env`)

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private API key |
| `PORT` | Optional API port; defaults to `3000` |

### Frontend

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Deployed API base URL; defaults to `http://localhost:3000` for local development |

When deploying the frontend, set `VITE_API_URL` to the public backend URL, without a trailing slash.

## Publish the source on GitHub

Create a **public** or **private** empty repository on GitHub (do not initialize it with a README or `.gitignore`). Then run these commands from the project folder in PowerShell, replacing the URL with your repository URL:

```powershell
cd C:\Users\HP\Desktop\backend
git init
git add .
git status --short
```

Before committing, confirm `bc/.env`, `node_modules`, `frontend/dist`, and `bc/src/bash.exe.stackdump` are not listed. Then publish:

```powershell
git commit -m "Initial project upload"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

If Git asks for your identity, configure `git config --global user.name` and `git config --global user.email` with the name and email you want associated with commits. Never put access tokens or passwords in the repository or remote URL.

## Deploy it for a live showcase

GitHub stores the source code; it does not by itself run this full-stack app. A typical deployment uses:

1. **MongoDB Atlas** for a hosted MongoDB database.
2. **ImageKit** for image storage.
3. **Render** (or another Node.js host) for the `bc` API. Set the root directory to `bc`, the start command to `npm start`, and configure `MONGODB_URI` and `IMAGEKIT_PRIVATE_KEY` as private environment variables. The API listens on the host-provided `PORT` or port `3000`.
4. **Vercel** (or another static host) for the `frontend` app. Set the root directory to `frontend`, the build command to `npm run build`, the output directory to `dist`, and `VITE_API_URL` to the deployed API URL. Redeploy after setting or changing this variable.

After deployment, test both loading the feed and uploading an image. Add the live demo and source repository links to your portfolio or resume. You can also add screenshots or a short demo video to this README once you have them.

# Mern-photo-sharing-app

