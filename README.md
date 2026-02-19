# Netflix Clone - React.js Frontend Application

A professional Netflix-style frontend web application built with React.js, featuring authentication, movie browsing, and personal watchlist functionality.

## 🎬 Features

### Authentication System
- ✅ User signup and login with LocalStorage
- ✅ Protected routes (authentication required)
- ✅ Secure session management
- ✅ Logout functionality with redirect

### UI & Design
- ✅ Netflix-style dark theme
- ✅ Responsive design (mobile + desktop)
- ✅ Modern, clean interface
- ✅ Smooth animations and transitions
- ✅ Hover effects on movie cards

### Movie Features
- ✅ Search movies using OMDB API
- ✅ Browse movies by genre (Action, Comedy, Drama)
- ✅ Popular and latest movies sections
- ✅ Detailed movie information pages
- ✅ Movie ratings and metadata
- ✅ Pagination support

### Personalization
- ✅ Add movies to favorites
- ✅ Create personal watchlist
- ✅ Persistent data using LocalStorage
- ✅ Quick access to favorite movies

## 🛠️ Tech Stack

- **Frontend**: React.js 18 with Hooks
- **Routing**: React Router v6
- **Styling**: Tailwind CSS with custom Netflix theme
- **HTTP Client**: Axios
- **Storage**: LocalStorage for auth and user data
- **API**: OMDB API for movie data
- **Build Tool**: Vite
- **Code Quality**: ESLint

## 📁 Project Structure

```
netflix-clone/
├── public/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx      # Navigation header
│   │   ├── MovieCard.jsx   # Movie card component
│   │   ├── MovieList.jsx   # Movie list container
│   │   ├── LoadingSpinner.jsx
│   │   ├── SkeletonLoader.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/            # React Context
│   │   └── AuthContext.jsx # Authentication context
│   ├── hooks/              # Custom React hooks
│   │   └── useMovies.js    # Movie data management
│   ├── pages/              # Page components
│   │   ├── Home.jsx        # Homepage with movie sections
│   │   ├── Login.jsx       # Login page
│   │   ├── Signup.jsx      # Signup page
│   │   ├── Search.jsx      # Search results page
│   │   ├── MovieDetails.jsx # Movie details page
│   │   ├── Favorites.jsx   # User favorites
│   │   └── Watchlist.jsx   # User watchlist
│   ├── services/           # API and utility services
│   │   ├── omdbApi.js      # OMDB API integration
│   │   └── localStorage.js # LocalStorage utilities
│   ├── styles/             # CSS and styling
│   │   └── index.css       # Global styles and Tailwind
│   ├── App.jsx             # Main app component
│   └── main.jsx            # App entry point
├── .env                    # Environment variables
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore file
├── .eslintrc.cjs           # ESLint configuration
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd netflix-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   The `.env` file is already configured with the OMDB API key:
   ```
   VITE_OMDB_API_KEY=eb1c8976
   VITE_OMDB_BASE_URL=https://www.omdbapi.com
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 📱 Usage

### Getting Started
1. **Sign up** for a new account or **login** with existing credentials
2. **Browse movies** on the homepage or use the search bar
3. **Click on any movie** to view detailed information
4. **Add movies** to your favorites or watchlist using the heart/book icons
5. **Access your collections** from the navigation menu

### Features Explained

#### Authentication
- Simple signup/login system (any email/password combination works for demo)
- User data stored securely in LocalStorage
- Automatic session persistence

#### Movie Browsing
- **Home**: Popular movies with genre filters
- **Search**: Find movies by title, actor, or keyword
- **Genres**: Browse Action, Comedy, Drama, and Latest movies
- **Details**: Comprehensive movie information including ratings, cast, and plot

#### Personal Collections
- **Favorites**: Quick access to loved movies
- **Watchlist**: Movies you want to watch later
- **Persistent**: Data saved across browser sessions

## 🎨 Customization

### Colors & Theme
The Netflix theme is defined in `tailwind.config.js`:
- `netflix-black`: Main background (#141414)
- `netflix-red`: Primary accent (#E50914)
- `netflix-gray`: Secondary text (#808080)

### Adding New Features
1. **New Pages**: Add to `/src/pages/` and update routes in `App.jsx`
2. **Components**: Create reusable components in `/src/components/`
3. **API Integration**: Extend services in `/src/services/`
4. **State Management**: Add custom hooks in `/src/hooks/`

## 🚀 Deployment

### Netlify Deployment
1. **Push code to GitHub**
2. **Connect to Netlify**:
   - Go to netlify.com
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
3. **Configure build settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. **Add environment variables** in Netlify dashboard:
   - `VITE_OMDB_API_KEY=eb1c8976`
   - `VITE_OMDB_BASE_URL=https://www.omdbapi.com`
5. **Deploy site**

### Vercel Deployment
1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```
2. **Login to Vercel**:
   ```bash
   vercel login
   ```
3. **Deploy**:
   ```bash
   vercel
   ```
4. **Add environment variables** in Vercel dashboard

### Manual Deployment
1. **Build the project**:
   ```bash
   npm run build
   ```
2. **Upload `dist` folder** to your hosting provider
3. **Ensure environment variables** are set on the server

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🐛 Troubleshooting

### Common Issues

1. **API Key Issues**
   - Ensure `.env` file is properly configured
   - Check OMDB API key validity
   - Verify environment variables are loaded

2. **Build Errors**
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check for missing dependencies in package.json

3. **Styling Issues**
   - Ensure Tailwind CSS is properly imported
   - Check Tailwind configuration in `tailwind.config.js`

4. **LocalStorage Issues**
   - Check browser localStorage permissions
   - Clear browser cache if needed

### Getting Help
- Check browser console for error messages
- Verify all dependencies are installed
- Ensure environment variables are set correctly

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **OMDB API** for providing movie data
- **Netflix** for design inspiration
- **React.js** team for the amazing framework
- **Tailwind CSS** for utility-first styling

## 📞 Support

If you encounter any issues or have questions, please:
1. Check the troubleshooting section above
2. Review the code comments for implementation details
3. Test all features in the development environment

---

**Happy Coding! 🎬🍿**
