# Manmohan Furniture - E-commerce Website

A modern, stylish, and mobile-friendly e-commerce website for Manmohan Furniture, featuring premium furniture collections with WhatsApp integration for quotes and direct calling functionality.

## Features

### 🏠 Homepage
- **Hero Banner**: Eye-catching banner with company name and tagline
- **Navigation Bar**: Responsive navigation with smooth scrolling
- **Categories Grid**: 9 furniture categories with elegant icons
- **About Section**: Company information with key features
- **Responsive Design**: Works perfectly on desktop and mobile devices

### 🛋️ Product Categories
1. **Dining Tables** - Elegant dining solutions
2. **Sofas** - Comfortable seating options
3. **Beds** - Luxurious bedroom furniture
4. **Sofa Cum Beds** - Space-saving dual-purpose furniture
5. **Dressing Tables** - Beautiful vanity solutions
6. **Centre Tables** - Stylish living room centerpieces
7. **Mandirs** - Sacred spaces for spiritual needs
8. **Mattresses** - Premium comfort solutions
9. **Wardrobes** - Spacious storage solutions

### 📱 Contact Features
- **WhatsApp Integration**: Direct messaging for quotes
- **Call Now**: One-click calling functionality
- **Contact Form**: Inquiry form that sends messages via WhatsApp
- **Business Information**: Address, phone, email, and hours

### 🎨 Design Features
- **Warm Color Scheme**: Wood, beige, white, and golden accents
- **Premium Typography**: Playfair Display and Inter fonts
- **Smooth Animations**: Fade-in effects and hover animations
- **Mobile-First**: Fully responsive design
- **Modern UI**: Clean, elegant interface

## File Structure

```
├── index.html                 # Homepage
├── contact.html              # Contact page
├── category-*.html           # Category pages (9 files)
├── styles.css               # Main stylesheet
├── script.js                # JavaScript functionality
└── README.md                # This file
```

## Customization Guide

### 📞 Contact Information
Update the following in `script.js`:
```javascript
const phoneNumber = '919876543210'; // Replace with actual phone number
```

### 🏢 Business Information
Update contact details in:
- `contact.html` - Contact page information
- `index.html` - Footer contact info
- All category pages - Footer contact info

### 🎨 Color Scheme
Modify CSS variables in `styles.css`:
```css
:root {
    --primary-color: #8B4513;    /* Saddle Brown */
    --secondary-color: #D2B48C;  /* Tan */
    --accent-color: #DAA520;     /* Goldenrod */
    --light-beige: #F5F5DC;      /* Beige */
    --cream: #FFF8DC;            /* Cornsilk */
}
```

### 🛋️ Product Information
Add or modify products in `script.js` under the `productData` object:
```javascript
const productData = {
    'category-name': [
        {
            title: 'Product Name',
            description: 'Product description',
            image: 'fas fa-icon-name'
        }
    ]
};
```

## How to Use

### 🚀 Getting Started
1. Open `index.html` in a web browser
2. Navigate through categories using the navigation menu
3. Click on category cards to view products
4. Use "Get Quote" to message on WhatsApp
5. Use "Call Now" to make a direct call

### 📱 WhatsApp Integration
- **Get Quote Button**: Opens WhatsApp with pre-filled message
- **Contact Form**: Sends form data via WhatsApp message
- **Product-Specific**: Each product has customized WhatsApp messages

### 📞 Call Functionality
- **Call Now Button**: Directly calls the business number
- **Mobile Optimized**: Works on both mobile and desktop

## Browser Support
- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Performance Features
- **Optimized Images**: Placeholder icons for fast loading
- **Smooth Scrolling**: Enhanced user experience
- **Lazy Loading**: Efficient resource management
- **Mobile Optimization**: Fast loading on mobile devices

## SEO Features
- **Semantic HTML**: Proper heading structure
- **Meta Tags**: Viewport and charset optimization
- **Alt Text**: Descriptive image alternatives
- **Clean URLs**: SEO-friendly page structure

## Future Enhancements
- Add real product images
- Implement search functionality
- Add customer reviews section
- Include product comparison feature
- Add wishlist functionality
- Implement online booking system

## Support
For any questions or customization needs, please contact the development team.

---

**Manmohan Furniture** - Crafting Dreams into Reality
