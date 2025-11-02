# GrowApply - Setup Guide

## 🚀 Quick Start

This guide will help you set up the GrowApply project for development.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Git** - [Download](https://git-scm.com/)
- **Expo CLI** - Install with `npm install -g expo-cli`

## 📦 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/GrowApply.git
cd GrowApply
```

### 2. Set Up Supabase

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Get your project URL and anon key from Settings > API
4. Save these credentials for the next steps

### 3. Mobile App Setup

```bash
cd mobile
npm install

# Copy environment variables template
cp .env.example .env

# Edit .env and add your Supabase credentials
# EXPO_PUBLIC_SUPABASE_URL=your_url_here
# EXPO_PUBLIC_SUPABASE_ANON_KEY=your_key_here

# Start the development server
npm start
```

You can now:
- Press `a` to open in Android emulator
- Press `i` to open in iOS simulator
- Scan QR code with Expo Go app on your phone

### 4. Chrome Extension Setup

```bash
cd extension
npm install

# Build the extension
npm run build

# Or run in development mode with auto-rebuild
npm run dev
```

**Loading the extension in Chrome:**
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select the `extension/dist` folder

### 5. API Setup

```bash
cd api
npm install

# Copy environment variables template
cp .env.example .env

# Edit .env and add your Supabase credentials
# SUPABASE_URL=your_url_here
# SUPABASE_SERVICE_KEY=your_service_role_key_here

# Start local development server
npm run dev
```

The API will be available at `http://localhost:3000`

## 🗄️ Database Setup

Run these SQL commands in your Supabase SQL Editor:

```sql
-- Create users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  display_name TEXT,
  pro_status BOOLEAN DEFAULT FALSE,
  streak_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create applications table
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  company TEXT NOT NULL,
  position TEXT NOT NULL,
  status TEXT DEFAULT 'Applied',
  applied_date DATE DEFAULT CURRENT_DATE,
  source TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create forest_progress table
CREATE TABLE forest_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  total_trees INTEGER DEFAULT 0,
  last_growth_date DATE,
  level TEXT DEFAULT 'Seedling'
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE forest_progress ENABLE ROW LEVEL SECURITY;

-- Create policies (users can only access their own data)
CREATE POLICY "Users can view own data" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can view own applications" ON applications
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own forest" ON forest_progress
  FOR ALL USING (auth.uid() = user_id);
```

## 🧪 Testing the Setup

### Test Mobile App
```bash
cd mobile
npm start
```
You should see the Expo QR code in your terminal.

### Test Extension
1. Load the extension in Chrome (see step 4 above)
2. Click the extension icon
3. You should see the popup with "🌱 GrowApply"

### Test API
```bash
cd api
npm run dev
# Visit http://localhost:3000 in your browser
# You should see: {"message": "🌱 GrowApply API", ...}
```

## 📱 Development Workflow

1. **Mobile Development**: Edit files in `mobile/app/` and the Expo dev server will hot-reload
2. **Extension Development**: Run `npm run dev` in the `extension/` folder for auto-rebuild
3. **API Development**: Use `npm run dev` in the `api/` folder with Vercel CLI

## 🚢 Deployment

### Deploy API to Vercel
```bash
cd api
npm install -g vercel
vercel login
vercel
```

### Build Mobile App
```bash
cd mobile
eas build --platform android
eas build --platform ios
```

### Publish Extension
```bash
cd extension
npm run build
# Upload the dist/ folder to Chrome Web Store
```

## 🔧 Troubleshooting

### "Cannot find module" errors
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Expo app won't start
```bash
# Clear Expo cache
expo start -c
```

### Extension not loading
- Make sure you built it first: `npm run build`
- Check Chrome's extension page for error messages
- Verify manifest.json is in the dist folder

## 📚 Next Steps

- Review the [plan.md](./plan.md) for the full project roadmap
- Set up authentication in Supabase
- Implement the forest visualization
- Add job tracking functionality

## 🆘 Need Help?

- Check the [issues](https://github.com/yourusername/GrowApply/issues) page
- Review the [plan.md](./plan.md) for architecture details

---

**Happy coding! 🌱**
