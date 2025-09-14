// Sample property data
const properties = [
    {
        id: 1,
        title: "Modern Family Home",
        location: "Bengaluru",
        price: 450000,
        type: "house",
        bedrooms: 4,
        bathrooms: 3,
        area: 2500,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Beautiful modern family home with spacious living areas, updated kitchen, and a lovely backyard perfect for entertaining.",
        features: ["Garage", "Garden", "Pool", "Fireplace"],
        year: 2020,
        agent: "Sai",
        phone: "+91 9876543210"
    },
    {
        id: 2,
        title: "Luxury Apartment",
        location: "Mumbai",
        price: 320000,
        type: "apartment",
        bedrooms: 2,
        bathrooms: 2,
        area: 1200,
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Stunning luxury apartment with panoramic city views, high-end finishes, and access to premium amenities.",
        features: ["Gym", "Concierge", "Rooftop", "Parking"],
        year: 2022,
        agent: "Bramhananda",
        phone: "+91 7995169089"
    },
    {
        id: 3,
        title: "Cozy Condo",
        location: "Delhi",
        price: 280000,
        type: "condo",
        bedrooms: 2,
        bathrooms: 1,
        area: 900,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Charming condo with river views, perfect for young professionals or small families.",
        features: ["River View", "Balcony", "Storage"],
        year: 2019,
        agent: "Anvesh",
        phone: "+91 7981400398"
    },
    {
        id: 4,
        title: "Elegant Villa",
        location: "Kolkata",
        price: 750000,
        type: "villa",
        bedrooms: 5,
        bathrooms: 4,
        area: 3500,
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Magnificent villa with stunning architecture, private pool, and breathtaking hillside views.",
        features: ["Pool", "Garden", "Garage", "Wine Cellar", "Home Office"],
        year: 2021,
        agent: "Vamsi",
        phone: "+91 6303452142"
    },
    {
        id: 5,
        title: "Urban Loft",
        location: "Hyderabad",
        price: 380000,
        type: "apartment",
        bedrooms: 1,
        bathrooms: 1,
        area: 800,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Stylish urban loft with exposed brick walls, high ceilings, and modern industrial design.",
        features: ["High Ceilings", "Exposed Brick", "Rooftop Access"],
        year: 2018,
        agent: "Venu",
        phone: "+91 9182300948"
    },
    {
        id: 6,
        title: "Suburban House",
        location: "Chennai",
        price: 420000,
        type: "house",
        bedrooms: 3,
        bathrooms: 2,
        area: 1800,
        image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Perfect family home in quiet suburban neighborhood with excellent schools nearby.",
        features: ["Garage", "Garden", "Playground", "Near Schools"],
        year: 2017,
        agent: "Bharath",
        phone: "+91 6300019290"
    }
];

// Global variables
let filteredProperties = [...properties];
let currentPage = 1;
const propertiesPerPage = 6;

// DOM elements
const propertiesGrid = document.getElementById('propertiesGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const propertyType = document.getElementById('propertyType');
const priceRange = document.getElementById('priceRange');
const bedrooms = document.getElementById('bedrooms');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const propertyModal = document.getElementById('propertyModal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.querySelector('.close');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const contactForm = document.getElementById('contactForm');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    displayProperties();
    setupEventListeners();
    setupSmoothScrolling();
});

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchBtn.addEventListener('click', filterProperties);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            filterProperties();
        }
    });

    // Filter functionality
    propertyType.addEventListener('change', filterProperties);
    priceRange.addEventListener('change', filterProperties);
    bedrooms.addEventListener('change', filterProperties);

    // Load more properties
    loadMoreBtn.addEventListener('click', loadMoreProperties);

    // Modal functionality
    closeModal.addEventListener('click', closePropertyModal);
    window.addEventListener('click', function(e) {
        if (e.target === propertyModal) {
            closePropertyModal();
        }
    });

    // Mobile menu
    hamburger.addEventListener('click', toggleMobileMenu);

    // Contact form
    contactForm.addEventListener('submit', handleContactForm);

    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
            // Close mobile menu if open
            navMenu.classList.remove('active');
        });
    });
}

// Display properties
function displayProperties() {
    propertiesGrid.innerHTML = '';
    
    const startIndex = 0;
    const endIndex = Math.min(currentPage * propertiesPerPage, filteredProperties.length);
    const propertiesToShow = filteredProperties.slice(startIndex, endIndex);

    if (propertiesToShow.length === 0) {
        propertiesGrid.innerHTML = '<div class="no-properties"><h3>No properties found matching your criteria</h3><p>Try adjusting your search filters</p></div>';
        loadMoreBtn.style.display = 'none';
        return;
    }

    propertiesToShow.forEach(property => {
        const propertyCard = createPropertyCard(property);
        propertiesGrid.appendChild(propertyCard);
    });

    // Show/hide load more button
    if (endIndex >= filteredProperties.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// Create property card element
function createPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'property-card';
    card.onclick = () => openPropertyModal(property);

    card.innerHTML = `
        <div class="property-image" style="background-image: url('${property.image}')">
            <div class="property-badge">${property.type.charAt(0).toUpperCase() + property.type.slice(1)}</div>
        </div>
        <div class="property-content">
            <div class="property-price">$${property.price.toLocaleString()}</div>
            <h3 class="property-title">${property.title}</h3>
            <div class="property-location">
                <i class="fas fa-map-marker-alt"></i>
                ${property.location}
            </div>
            <div class="property-features">
                <div class="feature">
                    <i class="fas fa-bed"></i>
                    ${property.bedrooms} bed
                </div>
                <div class="feature">
                    <i class="fas fa-bath"></i>
                    ${property.bathrooms} bath
                </div>
                <div class="feature">
                    <i class="fas fa-ruler-combined"></i>
                    ${property.area} sq ft
                </div>
            </div>
            <p class="property-description">${property.description}</p>
            <div class="property-actions">
                <button class="btn-primary" onclick="event.stopPropagation(); openPropertyModal(${property.id})">View Details</button>
                <button class="btn-secondary" onclick="event.stopPropagation(); contactAgent('${property.agent}', '${property.phone}')">Contact Agent</button>
            </div>
        </div>
    `;

    return card;
}

// Filter properties based on search and filter criteria
function filterProperties() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedType = propertyType.value;
    const selectedPriceRange = priceRange.value;
    const selectedBedrooms = bedrooms.value;

    filteredProperties = properties.filter(property => {
        // Search term filter
        const matchesSearch = !searchTerm || 
            property.title.toLowerCase().includes(searchTerm) ||
            property.location.toLowerCase().includes(searchTerm) ||
            property.description.toLowerCase().includes(searchTerm);

        // Property type filter
        const matchesType = !selectedType || property.type === selectedType;

        // Price range filter
        const matchesPrice = !selectedPriceRange || checkPriceRange(property.price, selectedPriceRange);

        // Bedrooms filter
        const matchesBedrooms = !selectedBedrooms || property.bedrooms >= parseInt(selectedBedrooms);

        return matchesSearch && matchesType && matchesPrice && matchesBedrooms;
    });

    currentPage = 1;
    displayProperties();
}

// Check if property price is within selected range
function checkPriceRange(price, range) {
    const [min, max] = range.split('-').map(Number);
    return price >= min && price <= max;
}

// Load more properties
function loadMoreProperties() {
    currentPage++;
    displayProperties();
}

// Open property details modal
function openPropertyModal(property) {
    if (typeof property === 'number') {
        property = properties.find(p => p.id === property);
    }

    modalContent.innerHTML = `
        <div class="modal-property">
            <div class="modal-image" style="background-image: url('${property.image}')"></div>
            <div class="modal-content-details">
                <div class="modal-header">
                    <h2>${property.title}</h2>
                    <div class="modal-price">$${property.price.toLocaleString()}</div>
                </div>
                <div class="modal-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${property.location}
                </div>
                <div class="modal-features">
                    <div class="feature-grid">
                        <div class="feature-item">
                            <i class="fas fa-bed"></i>
                            <span>${property.bedrooms} Bedrooms</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-bath"></i>
                            <span>${property.bathrooms} Bathrooms</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-ruler-combined"></i>
                            <span>${property.area} sq ft</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-calendar"></i>
                            <span>Built ${property.year}</span>
                        </div>
                    </div>
                </div>
                <div class="modal-description">
                    <h3>Description</h3>
                    <p>${property.description}</p>
                </div>
                <div class="modal-features-list">
                    <h3>Features</h3>
                    <ul>
                        ${property.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                <div class="modal-agent">
                    <h3>Contact Agent</h3>
                    <div class="agent-info">
                        <div class="agent-details">
                            <h4>${property.agent}</h4>
                            <p><i class="fas fa-phone"></i> ${property.phone}</p>
                        </div>
                        <button class="btn-primary" onclick="contactAgent('${property.agent}', '${property.phone}')">Contact Now</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Add modal-specific styles
    const style = document.createElement('style');
    style.textContent = `
        .modal-property {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0;
            min-height: 500px;
        }
        .modal-image {
            background-size: cover;
            background-position: center;
            border-radius: 15px 0 0 15px;
        }
        .modal-content-details {
            padding: 30px;
            overflow-y: auto;
        }
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 15px;
        }
        .modal-price {
            font-size: 1.8rem;
            font-weight: bold;
            color: #e74c3c;
        }
        .modal-location {
            color: #7f8c8d;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
        }
        .modal-location i {
            margin-right: 8px;
            color: #e74c3c;
        }
        .feature-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
            margin-bottom: 25px;
        }
        .feature-item {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px;
            background: #f8f9fa;
            border-radius: 8px;
        }
        .feature-item i {
            color: #e74c3c;
            width: 20px;
        }
        .modal-description, .modal-features-list {
            margin-bottom: 25px;
        }
        .modal-description h3, .modal-features-list h3 {
            color: #2c3e50;
            margin-bottom: 10px;
        }
        .modal-features-list ul {
            list-style: none;
            padding: 0;
        }
        .modal-features-list li {
            padding: 5px 0;
            color: #7f8c8d;
        }
        .modal-features-list li:before {
            content: "✓";
            color: #e74c3c;
            font-weight: bold;
            margin-right: 10px;
        }
        .modal-agent {
            border-top: 1px solid #e0e0e0;
            padding-top: 20px;
        }
        .agent-info {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 15px;
        }
        .agent-details h4 {
            color: #2c3e50;
            margin-bottom: 5px;
        }
        .agent-details p {
            color: #7f8c8d;
            margin: 0;
        }
        .agent-details i {
            color: #e74c3c;
            margin-right: 5px;
        }
        @media (max-width: 768px) {
            .modal-property {
                grid-template-columns: 1fr;
            }
            .modal-image {
                height: 200px;
                border-radius: 15px 15px 0 0;
            }
            .feature-grid {
                grid-template-columns: 1fr;
            }
            .agent-info {
                flex-direction: column;
                gap: 15px;
                align-items: flex-start;
            }
        }
    `;
    document.head.appendChild(style);

    propertyModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close property modal
function closePropertyModal() {
    propertyModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Contact agent function
function contactAgent(agentName, phone) {
    const message = `Hi ${agentName}, I'm interested in learning more about this property. Please contact me at your earliest convenience.`;
    
    // Create a simple contact form or use phone/email
    if (confirm(`Contact ${agentName}?\n\nPhone: ${phone}\n\nClick OK to copy phone number to clipboard.`)) {
        navigator.clipboard.writeText(phone).then(() => {
            alert('Phone number copied to clipboard!');
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = phone;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('Phone number copied to clipboard!');
        });
    }
}

// Toggle mobile menu
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Handle contact form submission
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const phone = contactForm.querySelector('input[type="tel"]').value;
    const message = contactForm.querySelector('textarea').value;

    // Simple form validation
    if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
    }

    // Simulate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Setup smooth scrolling for navigation
function setupSmoothScrolling() {
    // Add scroll effect to navbar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = '#fff';
            navbar.style.backdropFilter = 'none';
        }
    });
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0
    }).format(amount);
}

// Add some interactive animations
document.addEventListener('DOMContentLoaded', function() {
    // Animate property cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe property cards
    const propertyCards = document.querySelectorAll('.property-card');
    propertyCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Add search suggestions (optional enhancement)
function addSearchSuggestions() {
    const searchInput = document.getElementById('searchInput');
    const suggestions = ['Downtown', 'City Center', 'Riverside', 'Hillside', 'Suburbs', 'Modern', 'Luxury', 'Family', 'Apartment', 'House'];
    
    searchInput.addEventListener('input', function() {
        const value = this.value.toLowerCase();
        if (value.length > 1) {
            // You could implement a dropdown with suggestions here
            console.log('Search suggestions for:', value);
        }
    });
}

// Initialize search suggestions
addSearchSuggestions();

