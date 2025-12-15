# Firebase Setup - Complete Guide

## Part 1: Create Firebase Project

### Step-by-Step Instructions

1. **Visit Firebase Console**
   - Go to: https://console.firebase.google.com/
   - Sign in with your Google account

2. **Create New Project**
   - Click "Add project" or "Create a project"
   - Enter project name: `disaster-relief-fund` (or your choice)
   - Click "Continue"

3. **Google Analytics (Optional)**
   - You can enable or disable Google Analytics
   - For this project, you can disable it
   - Click "Create project"
   - Wait for project creation (takes ~30 seconds)

4. **Project Created!**
   - Click "Continue" when done

---

## Part 2: Enable Realtime Database

1. **Navigate to Realtime Database**
   - In the left sidebar, click "Build"
   - Click "Realtime Database"
   - Click "Create Database"

2. **Choose Database Location**
   - Select a location close to your users
   - Example: `us-central1` or `asia-southeast1`
   - Click "Next"

3. **Security Rules**
   - Select "Start in **test mode**"
   - This allows read/write for 30 days (we'll change this later)
   - Click "Enable"

4. **Database Created!**
   - You'll see an empty database with a URL like:
     `https://your-project-id-default-rtdb.firebaseio.com/`

---

## Part 3: Get Firebase Configuration

1. **Go to Project Settings**
   - Click the gear icon (⚙️) next to "Project Overview"
   - Select "Project settings"

2. **Add Web App**
   - Scroll down to "Your apps" section
   - Click the web icon `</>` (looks like `</>`)
   - App nickname: `Fund Tracker Web`
   - Don't check "Firebase Hosting"
   - Click "Register app"

3. **Copy Configuration**
   - You'll see a `firebaseConfig` object
   - Copy these values to your `.env.local`:

```javascript
// Example configuration (yours will be different)
const firebaseConfig = {
  apiKey: "AIzaSyB1234567890abcdefghijklmnopqrstuvw",
  authDomain: "your-project.firebaseapp.com",
  databaseURL: "https://your-project-default-rtdb.firebaseio.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abc123def456"
};
```

4. **Update .env.local**
   - Open `.env.local` in your project
   - Replace the values:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyB1234567890abcdefghijklmnopqrstuvw
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_DATABASE_URL=https://your-project-default-rtdb.firebaseio.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abc123def456
```

---

## Part 4: Initialize Database Data

### Method 1: Manual Entry (Visual)

1. **Go to Realtime Database**
   - Click "Realtime Database" in left sidebar
   - You'll see your database URL and a `null` value

2. **Add Root Node**
   - Hover over the database URL
   - Click the `+` icon
   - Name: `fundGoal`
   - Click the `+` icon next to `fundGoal`

3. **Add Current Amount**
   - Name: `currentAmount`
   - Value: `45000`
   - Press Enter

4. **Add Last Updated (Optional)**
   - Click `+` next to `fundGoal` again
   - Name: `lastUpdated`
   - Value: `1734278400000` (or current timestamp)
   - Press Enter

### Method 2: JSON Import (Faster)

1. **Click the 3 dots (⋮) next to your database URL**
2. **Select "Import JSON"**
3. **Upload this JSON file or paste:**

```json
{
  "fundGoal": {
    "currentAmount": 45000,
    "lastUpdated": 1734278400000
  }
}
```

4. **Click "Import"**

---

## Part 5: Update Security Rules

### Important: Change from Test Mode

1. **Click "Rules" tab** in Realtime Database
2. **Replace the rules with:**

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

### What These Rules Mean:
- **`.read: true`** - Anyone can read the fund amount (for displaying on website)
- **`.write: "auth != null"`** - Only authenticated users can write (prevent random people from changing the amount)

### How to Update When Write is Protected:
You can update the value directly from Firebase Console (you're already authenticated as the project owner):
1. Go to Realtime Database → Data tab
2. Click on `currentAmount` value
3. Edit and press Enter
4. Changes appear instantly on your website! ✨

---

## Part 6: Test the Connection

1. **Save all files**
2. **Restart your dev server:**
   ```bash
   # Stop the current server (Ctrl+C)
   npm run dev
   ```

3. **Open your browser:**
   - Go to http://localhost:3000
   - You should see the fund tracker with ₹45,000

4. **Test Real-time Updates:**
   - Keep your website open
   - Go to Firebase Console → Realtime Database
   - Change `currentAmount` to `50000`
   - Watch your website update automatically! 🎉

---

## Part 7: Deployment Preparation

### Production Security Rules (Recommended)

For production, use more restrictive rules:

```json
{
  "rules": {
    "fundGoal": {
      ".read": true,
      ".write": false
    }
  }
}
```

This prevents all writes from the client. You can still update from:
- Firebase Console (as project owner)
- Firebase Admin SDK (server-side)
- Cloud Functions

### Environment Variables for Production

When deploying to Vercel/Netlify:
1. Add all `NEXT_PUBLIC_*` variables in the hosting dashboard
2. Do NOT commit `.env.local` to git
3. Add `.env*.local` to `.gitignore` (already done)

---

## Troubleshooting

### Error: "Firebase not configured"
✅ **Solution:**
- Ensure `.env.local` exists in project root
- No quotes around values in `.env.local`
- Restart dev server after editing `.env.local`

### Error: "Permission denied"
✅ **Solution:**
- Check Firebase Console → Database → Rules
- Ensure `.read: true` is set for `fundGoal`
- Wait 1 minute for rules to propagate

### Error: "Cannot read properties of undefined"
✅ **Solution:**
- Verify database structure in Firebase Console
- Path should be exactly `fundGoal/currentAmount`
- Check browser console (F12) for detailed errors

### Website shows ₹45,000 always
✅ **Solution:**
- This is the fallback value when Firebase isn't connected
- Check browser console for connection errors
- Verify DATABASE_URL ends with `.firebaseio.com`

---

## Example: Updating Fund Amount

### From Firebase Console (Easiest):
1. Go to Realtime Database → Data
2. Click `currentAmount` value
3. Type new amount: `75000`
4. Press Enter
5. Website updates instantly!

### Using cURL:
```bash
curl -X PATCH \
  'https://your-project-default-rtdb.firebaseio.com/fundGoal.json' \
  -H 'Content-Type: application/json' \
  -d '{"currentAmount": 75000, "lastUpdated": 1734300000000}'
```

### Using PowerShell:
```powershell
$url = "https://your-project-default-rtdb.firebaseio.com/fundGoal.json"
$body = @{
    currentAmount = 75000
    lastUpdated = [int][double]::Parse((Get-Date -UFormat %s)) * 1000
} | ConvertTo-Json

Invoke-RestMethod -Uri $url -Method PATCH -Body $body -ContentType "application/json"
```

---

## Quick Reference

| Action | Location |
|--------|----------|
| View current amount | Firebase Console → Realtime Database → Data |
| Update amount | Click value → Edit → Enter |
| Change security rules | Database → Rules tab |
| Get config values | Project Settings → General → Your apps |
| View database URL | Realtime Database → Data (top of screen) |

---

## Next Steps

✅ Firebase configured
✅ Database initialized  
✅ Website working
✅ Real-time updates tested

Now you can:
- Customize the design
- Deploy to production
- Share with your batch
- Start collecting funds! 💙

---

**Questions?** Check the main README.md or QUICKSTART.md
