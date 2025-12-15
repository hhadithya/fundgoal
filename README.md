# Disaster Relief Fund Tracker

A modern, dark-themed real-time fund goal tracker built with Next.js, Firebase, and Framer Motion. This project displays the progress toward a disaster relief fund goal with live updates from Firebase Realtime Database.

## Features

- 🌙 **Modern Dark Theme** - Sleek glassmorphism design
- 🔄 **Real-time Updates** - Firebase onSnapshot integration for instant updates
- 📊 **Visual Progress Tracking** - Animated progress bars for Phase 1 and Ultimate goals
- 🎨 **Smooth Animations** - GSAP and Framer Motion for engaging transitions
- 📱 **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop
- 🎯 **Milestone Tracking** - Visual indicators for achieved milestones

## Fund Structure

- **Batch Fund**: ₹45,000 (already secured)
- **Phase 1 Goal**: ₹100,000 (primary target)
- **Ultimate Goal**: ₹120,000 (with additional emergency fund)
- **Extreme Additional**: ₹20,000 (for critical situations)

## Setup Instructions

### 1. Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable **Realtime Database**
4. Go to Project Settings → General → Your apps
5. Copy your Firebase configuration

### 2. Environment Variables

Update the `.env.local` file with your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_DATABASE_URL=https://your_project.firebaseio.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Firebase Database Structure

Set up your Firebase Realtime Database with this structure:

```json
{
  "fundGoal": {
    "currentAmount": 45000,
    "lastUpdated": 1734278400000
  }
}
```

### 4. Firebase Security Rules

Update your Firebase Realtime Database rules:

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

This allows public reading but requires authentication for writing (you can update from Firebase Console).

### 5. Install and Run

```bash
# Install dependencies (already done)
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Updating the Fund Amount

### Method 1: Firebase Console (Easiest)

1. Go to Firebase Console → Realtime Database
2. Navigate to `fundGoal/currentAmount`
3. Click edit and enter the new amount
4. The website will update automatically!

### Method 2: Using Firebase Admin SDK

```javascript
// Example Node.js script
const admin = require('firebase-admin');
admin.initializeApp();

const db = admin.database();
const fundRef = db.ref('fundGoal');

fundRef.update({
  currentAmount: 75000,
  lastUpdated: Date.now()
});
```

### Method 3: REST API

```bash
curl -X PATCH \
  'https://your-project.firebaseio.com/fundGoal.json' \
  -d '{"currentAmount": 75000, "lastUpdated": 1734278400000}'
```

## Technology Stack

- **Framework**: Next.js 15 (React 19)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion + GSAP
- **Database**: Firebase Realtime Database
- **Language**: TypeScript
- **Deployment**: Ready for Vercel/Netlify

## Project Structure

```
fundgoal/
├── app/
│   ├── globals.css          # Dark theme styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main fund tracker page
├── components/
│   ├── FloatingCircles.tsx  # Animated background
│   └── LoadingAnimation.tsx # Loading screen
├── lib/
│   └── firebase.ts          # Firebase configuration
└── .env.local               # Environment variables
```

## Key Features Explained

### Real-time Updates

The app uses Firebase's `onValue` listener to automatically update when the database changes:

```typescript
onValue(fundRef, (snapshot) => {
  const data = snapshot.val();
  setCurrentAmount(data.currentAmount);
});
```

### Progress Calculations

- **Phase 1**: Shows progress toward ₹100,000 goal
- **Ultimate Goal**: Shows progress toward ₹120,000 goal
- Both progress bars animate smoothly when data updates

### Milestone System

Visual indicators show when milestones are achieved:
- ✅ Batch Fund (₹45,000)
- Phase 1 Goal (₹100,000)
- Ultimate Goal (₹120,000)

## Customization

### Change Goal Amounts

Edit in `app/page.tsx`:

```typescript
const BATCH_FUND = 45000;
const PHASE_1_GOAL = 100000;
const ULTIMATE_GOAL = 120000;
const EXTREME_ADDITIONAL = 20000;
```

### Modify Colors

Update the CSS variables in `app/globals.css`:

```css
:root {
  --primary: #3b82f6;    /* Blue */
  --secondary: #8b5cf6;  /* Purple */
  --accent: #ec4899;     /* Pink */
  --success: #10b981;    /* Green */
}
```

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Environment Variables on Vercel

Add all `NEXT_PUBLIC_*` variables in Vercel Dashboard → Settings → Environment Variables

## Support

For issues or questions:
- Check Firebase Console for connection issues
- Verify `.env.local` is properly configured
- Ensure Firebase Realtime Database is enabled
- Check browser console for error messages

## License

MIT License - Feel free to use for your batch fund tracking needs!

---

**Made with 💙 for supporting our community**
