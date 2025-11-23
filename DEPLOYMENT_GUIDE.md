# Deploy MM Construction Website to Google Cloud Platform

## Option 1: Firebase Hosting (Recommended - Easiest)

Firebase Hosting is part of Google Cloud Platform and perfect for static websites.

### Prerequisites
- Google account
- Node.js installed on your computer (download from nodejs.org)

### Step-by-Step Deployment

#### 1. Install Firebase CLI
Open your terminal and run:
```bash
npm install -g firebase-tools
```

#### 2. Login to Firebase
```bash
firebase login
```
This will open a browser window to authenticate with your Google account.

#### 3. Initialize Firebase (First Time Only)
In your project folder, run:
```bash
firebase init hosting
```

When prompted:
- **Select a Firebase project**: Choose "Create a new project" or select existing
- **What do you want to use as your public directory?**: Press Enter (use current directory `.`)
- **Configure as a single-page app?**: No
- **Set up automatic builds?**: No
- **Overwrite index.html?**: No

#### 4. Deploy to Firebase
```bash
firebase deploy
```

That's it! Your site will be live at: `https://mm-construction.web.app`

#### 5. Custom Domain (Optional)
In Firebase Console:
1. Go to Hosting section
2. Click "Add custom domain"
3. Follow the DNS setup instructions
4. Your site will be at `www.mmconstruction.com` (or your domain)

---

## Option 2: Google Cloud Storage (Static Website Hosting)

### Step-by-Step

#### 1. Create a GCP Project
- Go to [console.cloud.google.com](https://console.cloud.google.com)
- Create a new project (e.g., "mm-construction")

#### 2. Create a Storage Bucket
```bash
# Install Google Cloud SDK first
gcloud init

# Create bucket (must be globally unique)
gsutil mb -b on gs://www.mmconstruction.com

# Make bucket public
gsutil iam ch allUsers:objectViewer gs://www.mmconstruction.com

# Configure for static website
gsutil web set -m index.html -e index.html gs://www.mmconstruction.com
```

#### 3. Upload Files
```bash
# Upload all files
gsutil -m cp -r index.html styles.css script.js images gs://www.mmconstruction.com
```

#### 4. Access Your Site
Your site will be available at: `http://www.mmconstruction.com.storage.googleapis.com`

#### 5. Setup Custom Domain
- Verify domain ownership in Google Search Console
- Create a CNAME record pointing to `c.storage.googleapis.com`

---

## Option 3: Google Cloud Run (For Dynamic Sites)

This option is overkill for a static site but useful if you want the Python server:

#### 1. Create Dockerfile
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY . .
EXPOSE 8080
ENV PORT=8080
CMD ["python", "server.py"]
```

#### 2. Deploy to Cloud Run
```bash
gcloud run deploy mm-construction \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

---

## Comparison

| Method | Cost | Speed | Ease | Best For |
|--------|------|-------|------|----------|
| **Firebase Hosting** | Free tier generous | Very Fast (CDN) | ⭐⭐⭐⭐⭐ Easiest | Static sites |
| **Cloud Storage** | $0.026/GB/month | Fast | ⭐⭐⭐ Moderate | Simple static |
| **Cloud Run** | Pay per use | Good | ⭐⭐ Complex | Dynamic sites |

---

## 🎯 My Recommendation

**Use Firebase Hosting** because:
- ✅ Free SSL certificate (HTTPS)
- ✅ Global CDN (fast worldwide)
- ✅ Free tier: 10 GB hosting, 360 MB/day
- ✅ Easy custom domain setup
- ✅ Automatic deployments
- ✅ Built-in analytics
- ✅ Version history and rollbacks

---

## Quick Start (TL;DR)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize (first time only)
firebase init hosting

# Deploy
firebase deploy
```

Done! Your site is live! 🚀

---

## Need Help?

If you encounter any issues:
1. Check Firebase documentation: https://firebase.google.com/docs/hosting
2. GCP Support: https://cloud.google.com/support
3. Firebase Console: https://console.firebase.google.com

