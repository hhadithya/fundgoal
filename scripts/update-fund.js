// Simple script to update fund amount in Firebase
// Usage: node update-fund.js <new_amount>

const https = require('https');

const FIREBASE_URL = process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL;
const newAmount = process.argv[2];

if (!newAmount) {
  console.error('❌ Please provide an amount: node update-fund.js 75000');
  process.exit(1);
}

if (!FIREBASE_URL) {
  console.error('❌ Firebase URL not found. Check your .env.local file');
  process.exit(1);
}

const amount = parseFloat(newAmount);
if (isNaN(amount)) {
  console.error('❌ Invalid amount. Please provide a valid number');
  process.exit(1);
}

const data = JSON.stringify({
  currentAmount: amount,
  lastUpdated: Date.now()
});

const url = new URL('/fundGoal.json', FIREBASE_URL);

const options = {
  hostname: url.hostname,
  path: url.pathname,
  method: 'PATCH',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

console.log('🚀 Updating fund amount to ₹' + amount.toLocaleString());

const req = https.request(options, (res) => {
  let responseData = '';

  res.on('data', (chunk) => {
    responseData += chunk;
  });

  res.on('end', () => {
    if (res.statusCode === 200) {
      console.log('✅ Fund amount updated successfully!');
      console.log('📊 New amount: ₹' + amount.toLocaleString());
      console.log('🌐 Your website will update automatically');
    } else {
      console.error('❌ Error updating fund:', res.statusCode);
      console.error(responseData);
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Network error:', error.message);
});

req.write(data);
req.end();
