# SJR Cleaning Services Website

A modern, responsive website for SJR Cleaning Services built with Next.js and TypeScript.

## Technology Stack

### **Framework & Runtime**
- **Next.js 14** - React-based framework with App Router
- **Node.js** - JavaScript runtime environment
- **TypeScript** - Type-safe JavaScript development

### **Styling & UI**
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for smooth transitions
- **Lucide React** - Modern icon library
- **Radix UI** - Accessible UI component primitives

### **Development Tools**
- **ESLint** - Code linting and quality assurance
- **PostCSS** - CSS processing
- **npm** - Package manager

## Deployment Instructions

### **For cPanel Hosting**

1. **Upload Files to cPanel:**
   - Login to your cPanel account
   - Open File Manager
   - Navigate to `public_html` directory
   - Upload **ALL contents** from the `out` folder

2. **Required Files to Upload:**
   ```
   public_html/
   ├── index.html                    ← Main website file
   ├── 404.html                     ← Error page
   ├── SJR_Clear.png               ← Company logo
   ├── main_img.jpg                ← Hero background image
   ├── commercial_img.jpg          ← Services image
   ├── _next/                      ← All CSS, JS, and assets (IMPORTANT!)
   │   ├── static/
   │   │   ├── chunks/            ← JavaScript files
   │   │   ├── css/               ← Stylesheet files
   │   │   └── media/             ← Font files
   │   └── [build-id]/            ← Build manifests
   └── 404/                        ← Error page folder
       └── index.html
   ```

3. **File Structure Requirements:**
   - Ensure `index.html` is in the **root** of `public_html`
   - Keep the `_next` folder structure intact
   - All image files should be accessible

### **Alternative Deployment Options**

#### **Vercel (Recommended for Next.js)**
```bash
npm install -g vercel
vercel --prod
```

#### **Netlify**
- Drag and drop the `out` folder to Netlify
- Or connect your GitHub repository

#### **GitHub Pages**
- Upload `out` folder contents to your repository
- Enable GitHub Pages in repository settings

## Key Features

-  **Responsive Design** - Mobile-first approach
-  **Scroll Snap** - Smooth section-to-section navigation
-  **Modern Animations** - Framer Motion transitions
-  **SEO Optimized** - Static site generation
-  **Fast Loading** - Optimized images and code splitting
-  **Accessible** - WCAG compliant components

## Sections

1. **Navigation** - Fixed header with logo and menu
2. **Hero** - Full-screen background with company intro
3. **Services** - Service cards with descriptions and images
4. **About** - Company information and values
5. **Why Choose Us** - Key differentiators
6. **Contact** - Contact information and form
7. **Footer** - Company logo and copyright

## Development

### **Prerequisites**
- Node.js 18+ 
- npm or yarn

### **Local Development**
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### **Available Scripts**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Support

For technical support or questions about this website, please contact propele.ca

---

**Built with ❤️ by Propele.ca