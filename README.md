# PrimeReal Estate - Real Estate Application

A modern, responsive real estate application built with HTML, CSS, and JavaScript. This application allows users to browse, search, and filter properties with an intuitive user interface.

## Features

### 🏠 Property Management
- **Property Listings**: Display properties with high-quality images, pricing, and details
- **Advanced Search**: Search by location, property type, or keywords
- **Smart Filtering**: Filter by property type, price range, and number of bedrooms
- **Property Details**: Detailed modal view with comprehensive property information

### 📱 Responsive Design
- **Mobile-First**: Fully responsive design that works on all devices
- **Modern UI**: Clean, professional interface with smooth animations
- **Interactive Elements**: Hover effects, smooth scrolling, and dynamic content

### 🔍 Search & Filter Capabilities
- **Real-time Search**: Instant search results as you type
- **Multiple Filters**: Filter by type (House, Apartment, Condo, Villa), price range, and bedrooms
- **Load More**: Pagination system to load additional properties

### 📞 Contact Features
- **Agent Contact**: Direct contact with property agents
- **Contact Form**: Integrated contact form for inquiries
- **Phone Integration**: Click-to-call functionality

## File Structure

```
realestateapp/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This documentation file
```

## Getting Started

1. **Open the Application**: Simply open `index.html` in your web browser
2. **Browse Properties**: Scroll through the featured properties section
3. **Search & Filter**: Use the search bar and filters to find specific properties
4. **View Details**: Click on any property card to see detailed information
5. **Contact Agents**: Use the contact buttons to reach out to property agents

## Usage Guide

### Searching for Properties
- Use the search bar in the hero section to search by location or property type
- Press Enter or click the search button to execute the search
- Clear the search field to see all properties again

### Filtering Properties
- **Property Type**: Select from House, Apartment, Condo, or Villa
- **Price Range**: Choose from predefined price ranges
- **Bedrooms**: Filter by minimum number of bedrooms
- Filters work in combination - you can use multiple filters at once

### Viewing Property Details
- Click on any property card to open the detailed modal
- The modal shows comprehensive information including:
  - High-resolution images
  - Detailed property specifications
  - Feature list
  - Agent contact information
- Click outside the modal or the X button to close

### Contacting Agents
- Click "Contact Agent" on any property card or in the modal
- The agent's phone number will be copied to your clipboard
- Use the contact form at the bottom of the page for general inquiries

## Technical Features

### Responsive Design
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Flexible Grid**: Properties grid adapts to different screen sizes
- **Touch-Friendly**: Optimized for touch interactions on mobile devices

### Performance Optimizations
- **Lazy Loading**: Properties load as needed
- **Efficient Filtering**: Client-side filtering for fast results
- **Smooth Animations**: CSS transitions and JavaScript animations

### Browser Compatibility
- Works on all modern browsers (Chrome, Firefox, Safari, Edge)
- Uses modern CSS features with fallbacks
- Progressive enhancement approach

## Customization

### Adding New Properties
To add new properties, edit the `properties` array in `script.js`:

```javascript
const properties = [
    {
        id: 7,
        title: "Your Property Title",
        location: "Property Location",
        price: 500000,
        type: "house", // house, apartment, condo, villa
        bedrooms: 3,
        bathrooms: 2,
        area: 2000,
        image: "https://your-image-url.com/image.jpg",
        description: "Property description...",
        features: ["Feature 1", "Feature 2", "Feature 3"],
        year: 2023,
        agent: "Agent Name",
        phone: "+1 (555) 123-4567"
    }
    // ... existing properties
];
```

### Styling Customization
- Edit `styles.css` to change colors, fonts, and layout
- Main color scheme uses `#e74c3c` (red) as the primary color
- All colors are defined as CSS custom properties for easy modification

### Adding New Features
- The modular JavaScript structure makes it easy to add new features
- Event listeners are organized in the `setupEventListeners()` function
- New filter options can be added to the HTML and corresponding JavaScript logic

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

This project is open source and available under the MIT License.

## Support

For questions or support, please contact the development team or create an issue in the project repository.

---

**PrimeReal Estate** - Your trusted partner in finding the perfect home.

