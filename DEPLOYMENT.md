# 🚀 Production Deployment Guide - Vue MRO System

## Problem 404 Not Found - Solution

### ❌ Error yang terjadi:
```
https://www.rimang.id/assets/index-I6GL-YlO.js 
net::ERR_ABORTED 404 (Not Found)
```

### ✅ Solusi yang diterapkan:

#### 1. **Configure BASE_URL di vite.config.js**
```javascript
base: '/',  // Set base URL untuk production
```

#### 2. **Tambahkan .htaccess untuk SPA Routing**
File `.htaccess` sudah dibuat di `dist/` folder dengan:
- Rewrite engine untuk client-side routing
- Cache busting untuk assets
- Gzip compression

### 📋 Checklist Deployment:

#### Step 1: Build Application
```bash
cd C:\projek\vue-mro-system
npm run build
```

Output: Folder `dist/` berisi:
- ✅ `index.html` (entry point)
- ✅ `assets/` (semua file JS, CSS, images dengan extension)
- ✅ `.htaccess` (routing config)

#### Step 2: Upload via FTP ke Hosting

**Struktur server yang benar:**
```
www.rimang.id/
├── index.html           ✅ (upload)
├── .htaccess            ✅ (upload - PENTING!)
└── assets/              ✅ (upload semua)
    ├── index-I6GL-YlO.js
    ├── vendor-vue-*.js
    ├── vendor-charts-*.js
    └── [semua chunk files]
```

#### Step 3: FTP Upload Settings

**Important: Enable "Show Hidden Files"**
- Di FTP client: Tampilkan file `.htaccess` (biasanya hidden)
- Upload `.htaccess` ke root (`/`)

**Files to Upload:**
1. `dist/index.html` → `/index.html`
2. `dist/.htaccess` → `/.htaccess`
3. `dist/assets/*` → `/assets/*`

#### Step 4: Verify Deployment

**Check file structure di hosting:**
```
ls -la /
```
Output harus menunjukkan:
- ✅ `index.html` - exists
- ✅ `.htaccess` - exists
- ✅ `assets/` - directory exists

**Test di browser:**
```
https://www.rimang.id                          ✅ Harus load
https://www.rimang.id/mro-dashboard            ✅ Harus load
https://www.rimang.id/aircraft                 ✅ Harus load
https://www.rimang.id/assets/index-*.js        ✅ Harus load
```

### 🔧 If Still Getting 404:

#### A. Check .htaccess is in correct location
```bash
# Via FTP or SSH
ls -la /home/your_user/public_html/.htaccess
```

#### B. Verify mod_rewrite is enabled on server
Contact hosting and ask: "Enable mod_rewrite on Apache"

#### C. Check if assets path is correct
Open browser DevTools → Network tab → Check actual URL of JS files

#### D. Alternative: Use relative paths
If `.htaccess` tidak work, update `vite.config.js`:
```javascript
base: '/mro/',  // Jika app di subdirectory
```

### 📊 Troubleshooting Common Issues:

| Issue | Solution |
|-------|----------|
| `Cannot find module assets` | Upload `.htaccess` file |
| `404 on js files` | Check `.htaccess` exists at `/` |
| `404 on all routes except /` | `.htaccess` rewrite rules not working |
| Files appear without extension | ✅ Already fixed in build |
| Blank page | Check console for JS errors |

### 🎯 Cache Busting

**Generated files punya hash:**
```
index-I6GL-YlO.js
vendor-charts-EgRaGFLB.js
aircraft-h5O58syW.js
```

Hash berubah setiap build → browser auto-refresh cache ✅

### 📈 Performance Tips

1. **Assets are cached for 1 year** (immutable)
2. **index.html tidak di-cache** (always fresh)
3. **Gzip compression enabled** untuk text files
4. **Code splitting implemented** untuk faster load

### 🚨 Important Notes

- ✅ `.htaccess` WAJIB di-upload
- ✅ Pastikan `mod_rewrite` enabled di hosting
- ✅ Jangan ubah vite.config.js BASE_URL setelah build
- ✅ Test dari real domain, bukan IP address

### 📞 Get Help

Jika masih 404:
1. Verify `.htaccess` exists: `https://www.rimang.id/.htaccess`
2. Check server logs (hosting dashboard)
3. Try: `https://www.rimang.id/index.html` - jika ini load, problem adalah routing

---

**Build Version:** Vue 3 + Vite + Code Splitting
**Last Updated:** December 4, 2025
