# 🚀 Quick Start Guide

## Step 1: Configure Firebase

1. **Create Firebase Project**
   - Go to https://console.firebase.google.com/
   - Click "Add project" or use existing project
   - Follow the setup wizard

2. **Enable Realtime Database**
   - In Firebase Console, go to Build → Realtime Database
   - Click "Create Database"
   - Choose a location (e.g., us-central1)
   - Start in **test mode** for now

3. **Get Your Config**
   - Go to Project Settings (gear icon) → General
   - Scroll to "Your apps" section
   - Click the web icon `</>` to add a web app
   - Copy the `firebaseConfig` object

4. **Update .env.local**
   ```bash
   # Open .env.local and replace with your values
   NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_DATABASE_URL=https://your-project.firebaseio.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
   NEXT_PUBLIC_FIREBASE_APP_ID=1:123:web:abc123
   ```

## Step 2: Initialize Database

1. **Go to Realtime Database in Firebase Console**
2. **Click on the + icon next to your database URL**
3. **Add this structure:**
   ```
   Name: fundGoal
   ```
   Then add child:
   ```
   Name: currentAmount
   Value: 45000
   ```

Or use the JSON import:
```json
{
  "fundGoal": {
    "currentAmount": 45000,
    "lastUpdated": 1734278400000
  }
}
```

## Step 3: Set Database Rules

1. **Click on "Rules" tab in Realtime Database**
2. **Replace with:**
   ```json
   {
     "rules": {
       "fundGoal": {
         ".read": true,
         ".write": "auth != null"
       }
     }
   }
   ```
3. **Click "Publish"**

Note: This allows anyone to read but only authenticated users to write. You can update values directly from Firebase Console without authentication.

## Step 4: Run the App

```bash
# Start development server
npm run dev
```

Open http://localhost:3000 - You should see your fund tracker!

## Step 5: Update Fund Amount

### Method A: Firebase Console (Easiest)
1. Go to Firebase Console → Realtime Database
2. Navigate to `fundGoal → currentAmount`
3. Click the value and edit it
4. Press Enter - your website updates instantly! 🎉

### Method B: Using the Script
```bash
# Load environment variables and run update script
node scripts/update-fund.js 75000
```

### Method C: Manual API Call
```bash
# Windows PowerShell
$body = '{"currentAmount": 75000, "lastUpdated": ' + [int][double]::Parse((Get-Date -UFormat %s)) + '000}'
Invoke-RestMethod -Uri "https://your-project.firebaseio.com/fundGoal.json" -Method PATCH -Body $body -ContentType "application/json"
```

## Common Issues

### ❌ "Firebase not configured"
- Check if `.env.local` exists in the project root
- Verify all values are correct (no quotes around values)
- Restart the dev server after changing .env.local

### ❌ "Unable to connect to database"
- Verify DATABASE_URL ends with `.firebaseio.com` (not `.app`)
- Check if Realtime Database is enabled in Firebase Console
- Ensure database rules allow reading

### ❌ Nothing updates when I change the value
- Check browser console for errors (F12)
- Verify the database path is exactly `fundGoal/currentAmount`
- Make sure you're changing the right database (check URL)

## Testing Real-time Updates

1. Open your website in browser
2. Open Firebase Console → Realtime Database
3. Change the `currentAmount` value
4. Watch your website update automatically! ✨

## Deployment to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel Dashboard
# Settings → Environment Variables → Add all NEXT_PUBLIC_* variables
```

## Next Steps

- ✅ Customize colors in `app/globals.css`
- ✅ Update fund goals in `app/page.tsx`
- ✅ Add your own content/messaging
- ✅ Deploy to production
- ✅ Share with your batch!

---

Need help? Check the main README.md for detailed documentation.
