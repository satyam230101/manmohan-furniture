// Mobile Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Category navigation function
function openCategory(categoryName) {
    // Create category page URL
    const categoryUrl = `category-${categoryName}.html`;
    
    // Navigate to category page
    window.location.href = categoryUrl;
}

// WhatsApp and Call functions
function openWhatsApp(productName = '') {
    const phoneNumber = '919876543210'; // Replace with actual WhatsApp number
    const message = productName ? 
        `Hi! I'm interested in ${productName}. Could you please provide more details and pricing?` : 
        'Hi! I\'m interested in your furniture. Could you please provide more details?';
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

function makeCall() {
    const phoneNumber = '+919876543210'; // Replace with actual phone number
    window.location.href = `tel:${phoneNumber}`;
}

// Contact form submission
function handleContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Get form values
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const message = formData.get('message');
    
    // Create WhatsApp message
    const whatsappMessage = `New Inquiry from ${name}:
    
Email: ${email}
Phone: ${phone}

Message: ${message}`;
    
    // Open WhatsApp with the message
    const phoneNumber = '919876543210'; // Replace with actual WhatsApp number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
    
    // Show success message
    alert('Thank you for your inquiry! We will contact you soon.');
    
    // Reset form
    form.reset();
}

// Add event listener to contact form if it exists
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#ffffff';
        navbar.style.backdropFilter = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.category-card, .product-card, .feature');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Product data for category pages
const productData = {
    'dining-tables': [
        {
            title: 'Classic Oak Dining Table',
            description: 'Handcrafted oak dining table perfect for family gatherings. Seats 6-8 people comfortably.',
            image: 'fas fa-utensils'
        },
        {
            title: 'Modern Glass Top Table',
            description: 'Contemporary design with tempered glass top and elegant wooden legs.',
            image: 'fas fa-utensils'
        },
        {
            title: 'Rustic Farmhouse Table',
            description: 'Traditional farmhouse style with distressed finish and sturdy construction.',
            image: 'fas fa-utensils'
        },
        {
            title: 'Extendable Dining Table',
            description: 'Space-saving design that extends to accommodate more guests when needed.',
            image: 'fas fa-utensils'
        }
    ],
    'sofas': [
        {
            title: 'Luxury 3-Seater Sofa',
            description: 'Premium comfort with high-quality fabric and elegant design.',
            image: 'fas fa-couch'
        },
        {
            title: 'Sectional Corner Sofa',
            description: 'Modular design perfect for large living rooms and family spaces.',
            image: 'fas fa-couch'
        },
        {
            title: 'Leather Recliner Sofa',
            description: 'Genuine leather with built-in reclining mechanism for ultimate comfort.',
            image: 'fas fa-couch'
        },
        {
            title: 'Modern L-Shaped Sofa',
            description: 'Contemporary design with clean lines and comfortable seating.',
            image: 'fas fa-couch'
        }
    ],
    'beds': [
        {
            title: 'King Size Platform Bed',
            description: 'Modern platform bed with built-in storage and elegant design.',
            image: 'fas fa-bed'
        },
        {
            title: 'Traditional Four Poster Bed',
            description: 'Classic four-poster design with canopy and ornate details.',
            image: 'fas fa-bed'
        },
        {
            title: 'Storage Bed with Drawers',
            description: 'Space-efficient design with multiple storage drawers underneath.',
            image: 'fas fa-bed'
        },
        {
            title: 'Upholstered Headboard Bed',
            description: 'Comfortable upholstered headboard with premium fabric finish.',
            image: 'fas fa-bed'
        }
    ],
    'sofa-cum-beds': [
        {
            title: 'Convertible Sofa Bed',
            description: 'Easy-to-convert sofa that transforms into a comfortable bed.',
            image: 'fas fa-couch'
        },
        {
            title: 'Futon Sofa Bed',
            description: 'Japanese-inspired design with smooth conversion mechanism.',
            image: 'fas fa-couch'
        },
        {
            title: 'Pull-Out Sofa Bed',
            description: 'Hidden bed mechanism that pulls out from underneath the sofa.',
            image: 'fas fa-couch'
        },
        {
            title: 'Daybed with Trundle',
            description: 'Versatile daybed with additional trundle bed for extra sleeping space.',
            image: 'fas fa-couch'
        }
    ],
    'dressing-tables': [
        {
            title: 'Vintage Vanity Table',
            description: 'Classic vintage design with large mirror and multiple drawers.',
            image: 'fas fa-mirror'
        },
        {
            title: 'Modern Dressing Table',
            description: 'Contemporary design with LED lighting and ample storage space.',
            image: 'fas fa-mirror'
        },
        {
            title: 'Corner Dressing Table',
            description: 'Space-saving corner design perfect for smaller bedrooms.',
            image: 'fas fa-mirror'
        },
        {
            title: 'Antique Style Vanity',
            description: 'Ornate antique-style design with intricate carvings and details.',
            image: 'fas fa-mirror'
        }
    ],
    'centre-tables': [
        {
            title: 'Glass Center Table',
            description: 'Elegant glass top with chrome legs, perfect for modern living rooms.',
            image: 'fas fa-table'
        },
        {
            title: 'Wooden Coffee Table',
            description: 'Solid wood construction with beautiful grain patterns and finish.',
            image: 'fas fa-table'
        },
        {
            title: 'Nesting Coffee Tables',
            description: 'Set of three nesting tables for flexible living room arrangements.',
            image: 'fas fa-table'
        },
        {
            title: 'Ottoman Coffee Table',
            description: 'Multi-functional ottoman that serves as both seating and table.',
            image: 'fas fa-table'
        }
    ],
    'mandirs': [
        {
            title: 'Traditional Wooden Mandir',
            description: 'Handcrafted wooden mandir with intricate carvings and traditional design.',
            image: 'fas fa-om'
        },
        {
            title: 'Modern Wall Mounted Mandir',
            description: 'Contemporary wall-mounted design with LED lighting and glass doors.',
            image: 'fas fa-om'
        },
        {
            title: 'Corner Mandir Unit',
            description: 'Space-efficient corner design with multiple shelves and storage.',
            image: 'fas fa-om'
        },
        {
            title: 'Portable Pooja Mandir',
            description: 'Lightweight and portable design perfect for small spaces.',
            image: 'fas fa-om'
        }
    ],
    'mattresses': [
        {
            title: 'Memory Foam Mattress',
            description: 'Premium memory foam mattress for superior comfort and support.',
            image: 'fas fa-bed'
        },
        {
            title: 'Orthopedic Mattress',
            description: 'Therapeutic mattress designed for proper spinal alignment and support.',
            image: 'fas fa-bed'
        },
        {
            title: 'Spring Mattress',
            description: 'Traditional spring mattress with pocketed coils for comfort.',
            image: 'fas fa-bed'
        },
        {
            title: 'Latex Mattress',
            description: 'Natural latex mattress with hypoallergenic properties.',
            image: 'fas fa-bed'
        }
    ],
    'wardrobes': [
        {
            title: 'Sliding Door Wardrobe',
            description: 'Space-efficient sliding door design with multiple compartments.',
            image: 'fas fa-archive'
        },
        {
            title: 'Walk-in Wardrobe',
            description: 'Custom walk-in wardrobe with hanging space and storage solutions.',
            image: 'fas fa-archive'
        },
        {
            title: 'Mirror Door Wardrobe',
            description: 'Full-length mirror doors with internal lighting and organization.',
            image: 'fas fa-archive'
        },
        {
            title: 'Corner Wardrobe',
            description: 'Corner design that maximizes space in smaller bedrooms.',
            image: 'fas fa-archive'
        }
    ]
};

// Function to generate product cards
function generateProductCards(category) {
    const products = productData[category] || [];
    return products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <i class="${product.image}"></i>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-actions">
                    <a href="#" class="btn-whatsapp" onclick="openWhatsApp('${product.title}')">
                        <i class="fab fa-whatsapp"></i>
                        Get Quote
                    </a>
                    <a href="#" class="btn-call" onclick="makeCall()">
                        <i class="fas fa-phone"></i>
                        Call Now
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}
