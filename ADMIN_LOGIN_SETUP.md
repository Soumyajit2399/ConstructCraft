# Admin Login Setup Guide

## 🗄️ Step 1: Create Supabase Tables

You need to create two tables in Supabase. Go to your Supabase dashboard and run these SQL queries:

### Create Admins Table

```sql
CREATE TABLE admins (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert a demo admin user
INSERT INTO admins (email, password, name) VALUES
('admin@constructcraft.com', 'admin123', 'Admin User');
```

### Create Users Table (Optional)

```sql
CREATE TABLE users (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert a demo user
INSERT INTO users (email, password, name) VALUES
('user@constructcraft.com', 'user123', 'Demo User');
```

---

## 🔑 Step 2: Login Credentials

Use these credentials to test:

**Admin Login:**
- Email: `admin@constructcraft.com`
- Password: `admin123`

**User Login (for future use):**
- Email: `user@constructcraft.com`
- Password: `user123`

---

## 🚀 Step 3: How to Use

1. **Start the backend:**
   ```powershell
   cd server
   npm run dev
   ```

2. **Start the frontend:**
   ```powershell
   npm run dev
   ```

3. **Go to Admin Login Page:**
   - Navigate to `/admin-login` route
   - Or click the admin login button in your navigation

4. **Login with admin credentials:**
   - Email: `admin@constructcraft.com`
   - Password: `admin123`

5. **Add Builders:**
   - After login, you'll see the "➕ Add New Builder" button
   - Click it to open the form
   - Fill in builder details
   - Click "Add Builder" to save

---

## ⚠️ Important Security Notes

### For Production:

1. **Use Password Hashing (bcrypt):**
   ```javascript
   import bcrypt from 'bcrypt';
   
   // When storing password
   const hashedPassword = await bcrypt.hash(password, 10);
   
   // When verifying password
   const isValid = await bcrypt.compare(password, hashedPassword);
   ```

2. **Use JWT Tokens:**
   ```javascript
   import jwt from 'jsonwebtoken';
   
   const token = jwt.sign({ email, role: 'admin' }, process.env.JWT_SECRET, {
     expiresIn: '24h'
   });
   ```

3. **Add HTTPS & Rate Limiting**

4. **Use Environment Variables for Secrets**

5. **Never commit passwords in code**

---

## 📁 File Structure

```
ConstructCraft/
├── server/
│   ├── routes/
│   │   ├── authRoutes.js        ← Login routes
│   │   ├── builderRoutes.js     ← Builder CRUD (admin protected)
│   │   └── ...
│   ├── middleware/
│   │   └── adminAuth.js         ← Admin verification middleware
│   └── server.js
└── src/
    ├── pages/
    │   ├── AdminLogin.jsx        ← Login form
    │   ├── Builders.jsx          ← Add builders (admin only)
    │   └── ...
    └── services/
        └── apiClient.js          ← Sends auth headers
```

---

## 🐛 Troubleshooting

### "Admin access required" error
- Make sure you're logged in as admin
- Check localStorage in DevTools → Application → Local Storage
- Verify `authToken` and `userRole: admin` are set

### "Cannot find module" error
- Make sure to restart the server after adding new route files
- Run `npm install` if any packages are missing

### Builders not showing
- Check if the `/builders` table exists in Supabase
- Check server logs for errors
- Verify CORS is enabled

---

## 📞 Support

If you need help:
1. Check the browser console (F12) for errors
2. Check the server terminal for logs
3. Verify Supabase connection in `server/config/supabase.js`
