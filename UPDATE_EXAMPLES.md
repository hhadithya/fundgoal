# Firebase Update Examples

## Quick Update Commands

### PowerShell (Windows)

```powershell
# Replace YOUR_DATABASE_URL with your actual Firebase URL
$url = "YOUR_DATABASE_URL/fundGoal.json"

# Update to ₹50,000
$body = '{"currentAmount": 50000, "lastUpdated": ' + ([int][double]::Parse((Get-Date -UFormat %s)) * 1000) + '}'
Invoke-RestMethod -Uri $url -Method PATCH -Body $body -ContentType "application/json"

# Update to ₹75,000
$body = '{"currentAmount": 75000, "lastUpdated": ' + ([int][double]::Parse((Get-Date -UFormat %s)) * 1000) + '}'
Invoke-RestMethod -Uri $url -Method PATCH -Body $body -ContentType "application/json"

# Update to ₹100,000 (Phase 1 complete!)
$body = '{"currentAmount": 100000, "lastUpdated": ' + ([int][double]::Parse((Get-Date -UFormat %s)) * 1000) + '}'
Invoke-RestMethod -Uri $url -Method PATCH -Body $body -ContentType "application/json"
```

### Bash (Linux/Mac)

```bash
# Replace YOUR_DATABASE_URL with your actual Firebase URL
URL="YOUR_DATABASE_URL/fundGoal.json"

# Update to ₹50,000
curl -X PATCH "$URL" \
  -H 'Content-Type: application/json' \
  -d "{\"currentAmount\": 50000, \"lastUpdated\": $(date +%s)000}"

# Update to ₹75,000
curl -X PATCH "$URL" \
  -H 'Content-Type: application/json' \
  -d "{\"currentAmount\": 75000, \"lastUpdated\": $(date +%s)000}"

# Update to ₹100,000 (Phase 1 complete!)
curl -X PATCH "$URL" \
  -H 'Content-Type: application/json' \
  -d "{\"currentAmount\": 100000, \"lastUpdated\": $(date +%s)000}"
```

### Python Script

```python
# save as update_fund.py
import requests
import time
import sys

FIREBASE_URL = "YOUR_DATABASE_URL"  # Replace with your URL

def update_fund(amount):
    url = f"{FIREBASE_URL}/fundGoal.json"
    data = {
        "currentAmount": amount,
        "lastUpdated": int(time.time() * 1000)
    }
    
    response = requests.patch(url, json=data)
    
    if response.status_code == 200:
        print(f"✅ Updated fund to ₹{amount:,}")
        print(f"🌐 Website will update automatically!")
    else:
        print(f"❌ Error: {response.status_code}")
        print(response.text)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python update_fund.py <amount>")
        print("Example: python update_fund.py 75000")
    else:
        amount = int(sys.argv[1])
        update_fund(amount)
```

Usage:
```bash
python update_fund.py 75000
```

### Node.js Script (Already Included)

```bash
node scripts/update-fund.js 75000
```

## Common Update Scenarios

### Scenario 1: Batch Fund Deposited
```json
{"currentAmount": 45000}
```
This is your starting point - ₹45,000 from the batch fund.

### Scenario 2: First Donations Received
```json
{"currentAmount": 52000}
```
₹7,000 additional donations received!

### Scenario 3: Halfway to Phase 1
```json
{"currentAmount": 72500}
```
Over halfway to the ₹100,000 goal!

### Scenario 4: Phase 1 Complete! 🎉
```json
{"currentAmount": 100000}
```
First phase goal achieved!

### Scenario 5: Reaching Ultimate Goal
```json
{"currentAmount": 120000}
```
Ultimate goal achieved - ₹120,000 raised!

## Testing Animations

To test the real-time update animations:

1. Open your website: http://localhost:3000
2. Open Firebase Console in another tab
3. Rapidly change values to see smooth transitions:
   - Start: 45000
   - Update to: 50000 (watch progress bar animate)
   - Update to: 60000 (watch progress bar animate)
   - Update to: 75000 (watch progress bar animate)

## Batch Update Script

If you need to update multiple times (for testing):

```powershell
# PowerShell - Updates every 3 seconds
$url = "YOUR_DATABASE_URL/fundGoal.json"
$amounts = @(45000, 50000, 60000, 75000, 90000, 100000, 110000, 120000)

foreach ($amount in $amounts) {
    $body = '{"currentAmount": ' + $amount + ', "lastUpdated": ' + ([int][double]::Parse((Get-Date -UFormat %s)) * 1000) + '}'
    Invoke-RestMethod -Uri $url -Method PATCH -Body $body -ContentType "application/json"
    Write-Host "Updated to ₹$amount" -ForegroundColor Green
    Start-Sleep -Seconds 3
}
```

## Monitor Changes

### View Current Value:

```powershell
# PowerShell
$url = "YOUR_DATABASE_URL/fundGoal.json"
(Invoke-RestMethod -Uri $url).currentAmount
```

```bash
# Bash
curl -s "YOUR_DATABASE_URL/fundGoal.json" | jq .currentAmount
```

### Watch for Changes (Continuously):

```powershell
# PowerShell - Check every 5 seconds
$url = "YOUR_DATABASE_URL/fundGoal.json"
while ($true) {
    $amount = (Invoke-RestMethod -Uri $url).currentAmount
    Write-Host "Current: ₹$amount" -ForegroundColor Cyan
    Start-Sleep -Seconds 5
}
```

## Important Notes

1. **Always use PATCH, not PUT**
   - PATCH updates only specified fields
   - PUT replaces entire object (can lose data)

2. **Include lastUpdated timestamp**
   - Helps track when changes were made
   - Useful for debugging

3. **Format: Integer, not String**
   - ✅ Correct: `"currentAmount": 75000`
   - ❌ Wrong: `"currentAmount": "75000"`

4. **Test in Development First**
   - Always test updates locally before production
   - Keep your production URL separate

## Security Best Practices

1. **Never expose your Firebase URL in public code**
2. **Use environment variables**
3. **Set proper security rules** (see FIREBASE_SETUP.md)
4. **Consider using Firebase Admin SDK for server-side updates**

## Need Help?

- Firebase Console: https://console.firebase.google.com
- Test your URL: `YOUR_DATABASE_URL/fundGoal.json`
- View in browser to see current values
- Check FIREBASE_SETUP.md for detailed configuration

---

**Remember:** Changes appear on your website instantly! 🚀
