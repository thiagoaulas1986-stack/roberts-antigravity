# Roberts LDC Design and Construction Website

Professional website for Roberts LDC Design and Construction - Cape Cod's premier landscaping and construction company.

## 🚀 Features

- **Fully Responsive** - Mobile-first design with optimized breakpoints
- **Performance Optimized** - Lazy loading, optimized animations, efficient event handlers
- **SEO Ready** - Schema.org markup, Open Graph tags, sitemap.xml
- **Accessible** - ARIA labels, skip navigation, keyboard friendly
- **Modern Design** - Clean, professional aesthetic with smooth animations

## 📁 Project Structure

```
roberts-website/
├── index.html              # Main landing page
├── carpentry.html          # Carpentry & construction services page
├── favicon.svg             # Site favicon
├── robots.txt              # Search engine directives
├── sitemap.xml             # XML sitemap for SEO
├── .htaccess               # Apache server configuration
├── css/
│   ├── styles.css          # Main stylesheet
│   ├── carpentry.css       # Carpentry page styles
│   └── design-system.css   # Design tokens (if exists)
├── js/
│   └── main.js             # Main JavaScript file
└── images/
    ├── logo-new.svg        # Company logo
    ├── hero-*.jpg          # Hero carousel images
    └── *.jpg               # Portfolio and service images
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **Vanilla JavaScript** - No frameworks, pure performance
- **Google Fonts** - Inter & Playfair Display

## 🚀 Deployment Checklist

### Before Deploy

- [x] Images optimized and compressed
- [x] Lazy loading implemented
- [x] Mobile menu functional
- [x] SEO meta tags complete
- [x] Open Graph tags added
- [x] Favicon created
- [x] robots.txt created
- [x] sitemap.xml created
- [x] Accessibility features added
- [x] Console logs removed
- [x] .htaccess configured

### After Deploy

- [ ] Update URLs in Open Graph tags (replace robertsldc.com with actual domain)
- [ ] Update sitemap.xml with actual domain
- [ ] Enable HTTPS redirect in .htaccess (uncomment lines)
- [ ] Set up Google Analytics
- [ ] Set up Google Search Console
- [ ] Submit sitemap to Google
- [ ] Test on real mobile devices
- [ ] Run PageSpeed Insights test
- [ ] Verify all links work
- [ ] Test contact form (when backend added)

## 📊 Performance Optimizations

### Images
- Lazy loading on all non-critical images
- First hero image loads eagerly
- Recommended: Convert to WebP format for 70% size reduction

### JavaScript
- RequestAnimationFrame for scroll events
- Passive event listeners
- Debounced/throttled scroll handlers
- IntersectionObserver for animations

### CSS
- CSS Grid for responsive layouts
- CSS Variables for theming
- Optimized transitions (0.5-0.6s)
- Will-change for GPU acceleration
- Mobile-first responsive design

### Server
- Gzip compression enabled
- Browser caching configured (1 year for images)
- Security headers set
- Directory browsing disabled

## 📱 Responsive Breakpoints

- **320px-480px** - Small mobile
- **481px-768px** - Mobile
- **769px-1024px** - Tablet
- **1025px+** - Desktop

## ♿ Accessibility Features

- Skip to main content link
- ARIA labels on interactive elements
- Proper heading hierarchy
- Alt text on all images
- Keyboard navigation support
- Focus visible indicators
- Semantic HTML5 elements

## 🔧 Configuration

### Update Contact Information

Edit in `index.html` and `carpentry.html`:
- Phone: (508) 364-4878
- Email: contact@roberts-landscape.com
- Address: 207 Iyannough Rd, Hyannis, MA 02601

### Update Social Media Links

Find social links in footer section:
- Instagram: https://www.instagram.com/robertsldc
- Facebook: https://www.facebook.com/robertsldc

### Enable HTTPS (After SSL Certificate)

Uncomment in `.htaccess`:
```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

## 🖼️ Image Optimization Guide

### Recommended Tools
- **TinyPNG** - https://tinypng.com (online)
- **ImageOptim** - https://imageoptim.com (Mac)
- **Squoosh** - https://squoosh.app (WebP conversion)

### Current Image Sizes
- Hero images: ~150-250KB (should be max 150KB)
- Portfolio images: ~200-400KB (should be max 100KB)
- Service images: ~150-300KB (should be max 80KB)

### Optimization Steps
1. Resize to max 1920px width for hero, 800px for others
2. Compress to 80% quality
3. Convert to WebP format
4. Update image references in HTML

## 📈 SEO Checklist

- [x] Descriptive title tags
- [x] Meta descriptions
- [x] Schema.org markup (LocalBusiness)
- [x] Open Graph tags
- [x] Twitter Card tags
- [x] Alt text on images
- [x] Semantic HTML
- [x] Mobile responsive
- [x] Fast loading
- [ ] SSL certificate
- [ ] Submit to Google Search Console
- [ ] Create Google My Business listing

## 🔗 Important Links

- **Google PageSpeed Insights**: https://pagespeed.web.dev/
- **Google Search Console**: https://search.google.com/search-console
- **Google Analytics**: https://analytics.google.com/
- **W3C Validator**: https://validator.w3.org/
- **WAVE Accessibility**: https://wave.webaim.org/

## 📝 Future Enhancements

### Phase 1 (Priority)
- [ ] Compress all images
- [ ] Convert images to WebP
- [ ] Add contact form backend
- [ ] Set up email notifications

### Phase 2 (Nice to Have)
- [ ] Blog section
- [ ] Client testimonials carousel
- [ ] Project case studies
- [ ] Before/after image slider
- [ ] Live chat integration
- [ ] Video gallery

### Phase 3 (Advanced)
- [ ] Client portal
- [ ] Online quote calculator
- [ ] Project timeline tracker
- [ ] Multi-language support

## 📞 Support

For technical support or questions about this website:
- Email: contact@roberts-landscape.com
- Phone: (508) 364-4878

## 📄 License

© 2024 Roberts LDC Design and Construction Inc. All rights reserved.

---

**Built with care and attention to detail** 🌿
