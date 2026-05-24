/**
 * LocalHaven - India Edition
 * Complete Application Logic
 */

// ============= GLOBAL APP DATA =============
const appData = {
    user: null,
    listings: [
        {
            id: 1,
            hostName: "Rajesh Kumar",
            location: "Jaipur, Rajasthan",
            title: "Traditional Rajasthani Haveli",
            description: "Experience royal Rajasthan in our beautifully restored historic haveli with authentic Rajasthani meals and cultural tours",
            price: 2500,
            rating: 4.9,
            reviews: 42,
            image: "🏰",
            bedrooms: 3,
            bathrooms: 2,
            maxGuests: 6,
            amenities: ["wifi", "kitchen", "garden", "ac"],
            hygieneCertified: true,
            backgroundVerified: true,
            homeVerified: true,
            insurance: true,
            allergenFriendly: ["vegetarian", "vegan", "gluten-free"],
            languages: ["Hindi", "English"],
            specialties: ["Rajasthani Cooking", "Heritage Tours", "Folk Music"]
        },
        {
            id: 2,
            hostName: "Priya Sharma",
            location: "Kerala, Kochi",
            title: "Backwater Houseboat Experience",
            description: "Stay in a traditional Kerala backwater houseboat with fresh seafood, spice market tours, and yoga sessions",
            price: 3000,
            rating: 4.8,
            reviews: 38,
            image: "🚤",
            bedrooms: 2,
            bathrooms: 1,
            maxGuests: 4,
            amenities: ["wifi", "kitchen", "ac"],
            hygieneCertified: true,
            backgroundVerified: true,
            homeVerified: true,
            insurance: true,
            allergenFriendly: ["vegetarian", "vegan"],
            languages: ["Malayalam", "English"],
            specialties: ["Cooking", "Yoga", "Backwater Tours"]
        },
        {
            id: 3,
            hostName: "Arun Patel",
            location: "Goa",
            title: "Coastal Goan Home",
            description: "Beachside property with authentic Goan cuisine, fishing trips, and sunset beach walks",
            price: 2200,
            rating: 4.7,
            reviews: 35,
            image: "🏖️",
            bedrooms: 2,
            bathrooms: 2,
            maxGuests: 5,
            amenities: ["wifi", "kitchen", "garden", "parking"],
            hygieneCertified: true,
            backgroundVerified: true,
            homeVerified: true,
            insurance: true,
            allergenFriendly: ["vegetarian", "vegan", "gluten-free"],
            languages: ["Konkani", "English"],
            specialties: ["Goan Cooking", "Fishing", "Beach Activities"]
        },
        {
            id: 4,
            hostName: "Ravi Singh",
            location: "Udaipur, Rajasthan",
            title: "Lake Palace View Villa",
            description: "Luxury villa overlooking Lake Pichola with city palace views, traditional cuisine, and cultural shows",
            price: 3500,
            rating: 4.9,
            reviews: 28,
            image: "🏛️",
            bedrooms: 3,
            bathrooms: 3,
            maxGuests: 6,
            amenities: ["wifi", "kitchen", "garden", "parking"],
            hygieneCertified: true,
            backgroundVerified: true,
            homeVerified: true,
            insurance: true,
            allergenFriendly: ["vegetarian", "vegan"],
            languages: ["Hindi", "English"],
            specialties: ["Fine Dining", "Heritage Tours", "Arts & Crafts"]
        },
        {
            id: 5,
            hostName: "Meera Desai",
            location: "Mumbai, Maharashtra",
            title: "Suburban Mumbai Home",
            description: "Modern home in peaceful suburbs with access to street food tours, temples, and local markets",
            price: 2000,
            rating: 4.6,
            reviews: 32,
            image: "🏙️",
            bedrooms: 2,
            bathrooms: 2,
            maxGuests: 4,
            amenities: ["wifi", "kitchen", "ac", "parking"],
            hygieneCertified: true,
            backgroundVerified: true,
            homeVerified: true,
            insurance: true,
            allergenFriendly: ["vegetarian", "vegan", "gluten-free"],
            languages: ["Marathi", "English"],
            specialties: ["Street Food Tours", "Local Markets", "Bollywood Tours"]
        },
        {
            id: 6,
            hostName: "Vikram Reddy",
            location: "Hyderabad, Telangana",
            title: "Modern Hyderabadi Home",
            description: "Contemporary home in vibrant city with Hyderabadi biryani cooking classes, tech tours, and temple visits",
            price: 1800,
            rating: 4.7,
            reviews: 25,
            image: "🏠",
            bedrooms: 2,
            bathrooms: 2,
            maxGuests: 4,
            amenities: ["wifi", "kitchen", "ac"],
            hygieneCertified: true,
            backgroundVerified: true,
            homeVerified: true,
            insurance: true,
            allergenFriendly: ["vegetarian", "gluten-free"],
            languages: ["Telugu", "Hindi", "English"],
            specialties: ["Biryani Cooking", "Tech Tours", "Heritage Sites"]
        }
    ],
    experiences: [
        {
            id: 1,
            hostName: "Rajesh Kumar",
            title: "Traditional Rajasthani Cooking Class",
            description: "Learn to make authentic dal baati churma and other Rajasthani delicacies from scratch",
            duration: "3 hours",
            price: 1200,
            rating: 4.9,
            reviews: 28,
            location: "Jaipur, Rajasthan",
            maxGuests: 6,
            icon: "🍛"
        },
        {
            id: 2,
            hostName: "Priya Sharma",
            title: "Kerala Spice Market & Cooking Tour",
            description: "Explore spice markets and prepare traditional Kerala feast with coconut and spices",
            duration: "4 hours",
            price: 1500,
            rating: 4.8,
            reviews: 22,
            location: "Kochi, Kerala",
            maxGuests: 5,
            icon: "🌶️"
        },
        {
            id: 3,
            hostName: "Arun Patel",
            title: "Goan Fishing & Cooking Experience",
            description: "Join traditional fishing, learn fish curry secrets, enjoy sunset on the beach",
            duration: "5 hours",
            price: 1800,
            rating: 4.7,
            reviews: 18,
            location: "Goa",
            maxGuests: 4,
            icon: "🎣"
        },
        {
            id: 4,
            hostName: "Meera Desai",
            title: "Mumbai Street Food Tour",
            description: "Taste authentic street food from famous vendors, learn cooking secrets, meet local food lovers",
            duration: "3 hours",
            price: 800,
            rating: 4.8,
            reviews: 35,
            location: "Mumbai, Maharashtra",
            maxGuests: 8,
            icon: "🥟"
        },
        {
            id: 5,
            hostName: "Vikram Reddy",
            title: "Hyderabadi Biryani Masterclass",
            description: "Learn the secrets of authentic Hyderabadi biryani from a local chef with 20+ years experience",
            duration: "3.5 hours",
            price: 1300,
            rating: 4.9,
            reviews: 31,
            location: "Hyderabad, Telangana",
            maxGuests: 6,
            icon: "🍚"
        },
        {
            id: 6,
            hostName: "Ravi Singh",
            title: "Udaipur Heritage & Palace Tour",
            description: "Guided tour of city palaces, temples, and hidden heritage sites with local historian",
            duration: "4 hours",
            price: 1100,
            rating: 4.8,
            reviews: 24,
            location: "Udaipur, Rajasthan",
            maxGuests: 10,
            icon: "🏛️"
        }
    ],
    bookings: [],
    reviews: []
};

// ============= INITIALIZATION =============
document.addEventListener('DOMContentLoaded', function() {
    console.log('Application Initialized');
    setupEventListeners();
    displayListings();
    displayExperiences();
    loadUserData();
    updateDashboards();
});

// ============= EVENT LISTENERS =============
function setupEventListeners() {
    // Navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const section = this.getAttribute('data-section');
            if (section) {
                showSection(section);
            }
        });
    });

    // Auth modal
    document.getElementById('authToggleBtn').addEventListener('click', () => {
        openModal('authModal');
    });

    // Filters
    document.getElementById('filterLocation').addEventListener('change', filterListings);
    document.getElementById('filterGuests').addEventListener('change', filterListings);
    document.getElementById('filterCheckin').addEventListener('change', filterListings);
    document.getElementById('filterCheckout').addEventListener('change', filterListings);
    
    document.querySelectorAll('.allergy-filter').forEach(cb => {
        cb.addEventListener('change', filterListings);
    });

    document.querySelectorAll('.verify-filter').forEach(cb => {
        cb.addEventListener('change', filterListings);
    });

    // Experience search
    const expSearch = document.getElementById('experienceSearch');
    if (expSearch) {
        expSearch.addEventListener('keyup', searchExperiences);
    }
}

// ============= NAVIGATION =============
function showSection(sectionId) {
    // Deactivate all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Activate target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// ============= MODAL FUNCTIONS =============
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Close modal on background click
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        const modalId = event.target.id;
        closeModal(modalId);
    }
});

// ============= TAB SWITCHING =============
function switchTab(button, tabId) {
    if (!button || !tabId) return;

    // Get parent tabs container
    const tabsContainer = button.closest('.tabs');
    if (!tabsContainer) return;

    // Deactivate all tabs in this group
    tabsContainer.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    // Deactivate all tab contents
    const parent = tabsContainer.parentElement;
    parent.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));

    // Activate target tab
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');
    }
}

// ============= AUTHENTICATION =============
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }

    appData.user = {
        email: email,
        name: email.split('@')[0],
        role: 'guest',
        loyaltyPoints: 150
    };

    localStorage.setItem('localHavenUser', JSON.stringify(appData.user));
    updateAuthUI();
    closeModal('authModal');
    showSection('guest-dashboard');
    alert('✅ Login successful!');
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const role = document.getElementById('signup-role').value;

    if (!name || !email || !password) {
        alert('Please fill in all required fields');
        return;
    }

    appData.user = {
        name: name,
        email: email,
        role: role,
        loyaltyPoints: 0,
        createdAt: new Date()
    };

    localStorage.setItem('localHavenUser', JSON.stringify(appData.user));
    updateAuthUI();
    closeModal('authModal');

    if (role === 'host' || role === 'both') {
        alert('✅ Account created! Now complete your host profile.');
        showSection('host-signup');
    } else {
        alert('✅ Welcome to LocalHaven!');
        showSection('guest-dashboard');
    }
}

function updateAuthUI() {
    const btn = document.getElementById('authToggleBtn');
    if (appData.user) {
        btn.textContent = `👤 ${appData.user.name} (Logout)`;
        btn.className = 'btn-danger';
        btn.onclick = logout;
    } else {
        btn.textContent = 'Login / Sign Up';
        btn.className = 'btn-primary';
        btn.onclick = () => openModal('authModal');
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        appData.user = null;
        localStorage.removeItem('localHavenUser');
        updateAuthUI();
        showSection('home');
        alert('✅ Logged out successfully');
    }
}

function loadUserData() {
    const savedUser = localStorage.getItem('localHavenUser');
    if (savedUser) {
        appData.user = JSON.parse(savedUser);
        updateAuthUI();
    }

    const savedBookings = localStorage.getItem('localHavenBookings');
    if (savedBookings) {
        appData.bookings = JSON.parse(savedBookings);
    }

    const savedReviews = localStorage.getItem('localHavenReviews');
    if (savedReviews) {
        appData.reviews = JSON.parse(savedReviews);
    }
}

// ============= LISTINGS & FILTERING =============
function displayListings() {
    const container = document.getElementById('listingsContainer');
    if (!container) return;

    const html = appData.listings.map(listing => createListingHTML(listing)).join('');
    container.innerHTML = html;
}

function createListingHTML(listing) {
    const badges = [
        listing.hygieneCertified ? '✓ Hygiene Certified' : '',
        listing.backgroundVerified ? '✓ Background Verified' : '',
        listing.homeVerified ? '✓ Home Verified' : '',
        listing.insurance ? '✓ Insurance' : ''
    ].filter(b => b);

    return `
        <div class="listing-card">
            <div class="listing-image">${listing.image}</div>
            <div class="listing-content">
                <div class="listing-title">${listing.title}</div>
                <div class="listing-location">📍 ${listing.location}</div>
                
                <div class="listing-rating">
                    ${'⭐'.repeat(Math.floor(listing.rating))} ${listing.rating} (${listing.reviews})
                </div>

                <div class="listing-details">
                    <span>🛏️ ${listing.bedrooms} bed</span>
                    <span>🚿 ${listing.bathrooms} bath</span>
                    <span>👥 ${listing.maxGuests} guests</span>
                </div>

                <div class="badge-group">
                    ${badges.map(b => `<span class="badge badge-success">${b}</span>`).join('')}
                </div>

                <div style="margin: 1rem 0; font-size: 0.9rem; color: #666;">
                    <strong>Languages:</strong> ${listing.languages.join(', ')}<br>
                    <strong>Specialties:</strong> ${listing.specialties.join(', ')}
                </div>

                <div class="badge-group">
                    ${listing.allergenFriendly.map(a => `<span class="badge badge-info">${a}</span>`).join('')}
                </div>

                <div class="price-box">
                    <span class="price-display">₹${listing.price}/night</span>
                    <button class="btn-primary" onclick="openBookingModal(${listing.id})">Book Now</button>
                </div>
            </div>
        </div>
    `;
}

function filterListings() {
    const location = document.getElementById('filterLocation').value.toLowerCase();
    const guests = parseInt(document.getElementById('filterGuests').value) || 0;
    const checkin = document.getElementById('filterCheckin').value;
    const checkout = document.getElementById('filterCheckout').value;

    // Get selected allergies
    const allergies = Array.from(document.querySelectorAll('.allergy-filter:checked')).map(cb => cb.value);
    
    // Get selected verifications
    const verifications = Array.from(document.querySelectorAll('.verify-filter:checked')).map(cb => cb.value);

    const filtered = appData.listings.filter(listing => {
        // Location filter
        if (location && !listing.location.toLowerCase().includes(location)) {
            return false;
        }

        // Guests filter
        if (guests > 0 && listing.maxGuests < guests) {
            return false;
        }

        // Allergies filter
        if (allergies.length > 0) {
            const hasAllergies = allergies.every(allergy => 
                listing.allergenFriendly.includes(allergy)
            );
            if (!hasAllergies) return false;
        }

        // Verification filter
        if (verifications.length > 0) {
            const verifyMap = {
                'background': listing.backgroundVerified,
                'hygiene': listing.hygieneCertified,
                'home': listing.homeVerified,
                'insurance': listing.insurance
            };

            const hasVerifications = verifications.every(v => verifyMap[v]);
            if (!hasVerifications) return false;
        }

        return true;
    });

    const container = document.getElementById('listingsContainer');
    if (filtered.length === 0) {
        container.innerHTML = '<div class="alert alert-info" style="grid-column: 1/-1;">No listings match your criteria. Try adjusting your filters.</div>';
    } else {
        container.innerHTML = filtered.map(listing => createListingHTML(listing)).join('');
    }
}

// ============= BOOKING MODAL =============
let currentBookingListingId = null;

function openBookingModal(listingId) {
    if (!appData.user) {
        alert('Please login first to make a booking');
        openModal('authModal');
        return;
    }

    const listing = appData.listings.find(l => l.id === listingId);
    if (!listing) return;

    currentBookingListingId = listingId;

    document.getElementById('bookingModalTitle').textContent = listing.title;
    document.getElementById('booking-nightly').textContent = '₹' + listing.price;

    // Clear previous form
    document.getElementById('bookingForm').reset();
    document.querySelectorAll('.booking-allergy').forEach(cb => cb.checked = false);

    openModal('bookingModal');
}

function confirmBooking(event) {
    event.preventDefault();

    const listing = appData.listings.find(l => l.id === currentBookingListingId);
    if (!listing) return;

    const checkin = document.getElementById('booking-checkin').value;
    const checkout = document.getElementById('booking-checkout').value;
    const guests = parseInt(document.getElementById('booking-guests').value);
    const requests = document.getElementById('booking-requests').value;

    if (!checkin || !checkout) {
        alert('Please select check-in and check-out dates');
        return;
    }

    if (new Date(checkout) <= new Date(checkin)) {
        alert('Check-out date must be after check-in date');
        return;
    }

    const nights = Math.ceil((new Date(checkout) - new Date(checkin)) / (1000 * 60 * 60 * 24));
    const totalPrice = listing.price * nights;

    // Get selected allergies
    const allergies = Array.from(document.querySelectorAll('.booking-allergy:checked')).map(cb => cb.value);

    const booking = {
        id: Date.now(),
        listingId: currentBookingListingId,
        guestEmail: appData.user.email,
        guestName: appData.user.name,
        hostName: listing.hostName,
        title: listing.title,
        location: listing.location,
        checkin: checkin,
        checkout: checkout,
        nights: nights,
        guests: guests,
        allergies: allergies,
        specialRequests: requests,
        status: 'confirmed',
        price: listing.price,
        totalPrice: totalPrice,
        bookingDate: new Date().toISOString()
    };

    appData.bookings.push(booking);
    localStorage.setItem('localHavenBookings', JSON.stringify(appData.bookings));

    appData.user.loyaltyPoints = (appData.user.loyaltyPoints || 0) + Math.floor(totalPrice / 100);
    localStorage.setItem('localHavenUser', JSON.stringify(appData.user));

    closeModal('bookingModal');
    updateDashboards();

    alert(`✅ Booking Confirmed!\n\nProperty: ${listing.title}\nLocation: ${listing.location}\nDates: ${checkin} to ${checkout}\nTotal: ₹${totalPrice}\n\nYou earned ${Math.floor(totalPrice / 100)} loyalty points!`);
    
    showSection('guest-dashboard');
}

// ============= EXPERIENCES =============
function displayExperiences() {
    const container = document.getElementById('experiencesContainer');
    if (!container) return;

    const html = appData.experiences.map(exp => `
        <div class="experience-card">
            <div style="font-size: 3rem; margin-bottom: 1rem; text-align: center;">${exp.icon}</div>
            <h3 style="color: var(--primary); margin-bottom: 0.5rem;">${exp.title}</h3>
            <p style="color: #666; font-size: 0.95rem; margin-bottom: 1rem;">${exp.description}</p>
            
            <div style="margin-bottom: 1rem; font-size: 0.9rem;">
                <div><strong>📍</strong> ${exp.location}</div>
                <div><strong>⏱️</strong> ${exp.duration}</div>
                <div><strong>👨‍🍳</strong> Host: ${exp.hostName}</div>
                <div><strong>👥</strong> Max ${exp.maxGuests} guests</div>
            </div>

            <div style="margin-bottom: 1rem; color: var(--warning);">
                ${'⭐'.repeat(Math.floor(exp.rating))} ${exp.rating} (${exp.reviews} reviews)
            </div>

            <div style="margin-bottom: 1rem;">
                <strong style="color: var(--primary); font-size: 1.2rem;">₹${exp.price}</strong>
            </div>

            <button class="btn-primary" style="width: 100%;">Book Experience</button>
        </div>
    `).join('');

    container.innerHTML = html;
}

function searchExperiences(event) {
    const query = event.target.value.toLowerCase();
    const filtered = appData.experiences.filter(exp =>
        exp.title.toLowerCase().includes(query) ||
        exp.description.toLowerCase().includes(query) ||
        exp.location.toLowerCase().includes(query)
    );

    const container = document.getElementById('experiencesContainer');
    if (filtered.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #999;">No experiences found</div>';
    } else {
        const html = filtered.map(exp => `
            <div class="experience-card">
                <div style="font-size: 3rem; margin-bottom: 1rem; text-align: center;">${exp.icon}</div>
                <h3 style="color: var(--primary); margin-bottom: 0.5rem;">${exp.title}</h3>
                <p style="color: #666; font-size: 0.95rem; margin-bottom: 1rem;">${exp.description}</p>
                
                <div style="margin-bottom: 1rem; font-size: 0.9rem;">
                    <div><strong>📍</strong> ${exp.location}</div>
                    <div><strong>⏱️</strong> ${exp.duration}</div>
                    <div><strong>👥</strong> Max ${exp.maxGuests} guests</div>
                </div>

                <div style="margin-bottom: 1rem; color: var(--warning);">
                    ${'⭐'.repeat(Math.floor(exp.rating))} ${exp.rating} (${exp.reviews} reviews)
                </div>

                <div style="margin-bottom: 1rem;">
                    <strong style="color: var(--primary); font-size: 1.2rem;">₹${exp.price}</strong>
                </div>

                <button class="btn-primary" style="width: 100%;">Book Experience</button>
            </div>
        `).join('');
        container.innerHTML = html;
    }
}

// ============= HOST ONBOARDING =============
function submitHostOnboarding() {
    const name = document.getElementById('host-name').value;
    const email = document.getElementById('host-email').value;
    const location = document.getElementById('host-location').value;
    const homeType = document.getElementById('home-type').value;
    const terms = document.getElementById('host-terms').checked;
    const data = document.getElementById('host-data').checked;

    if (!name || !email || !location || !homeType) {
        alert('Please fill in all required fields');
        return;
    }

    if (!terms || !data) {
        alert('Please accept all terms and conditions');
        return;
    }

    const hostData = {
        name: name,
        email: email,
        phone: document.getElementById('host-phone').value,
        location: location,
        languages: document.getElementById('host-language').value,
        bio: document.getElementById('host-bio').value,
        address: document.getElementById('home-address').value,
        homeType: homeType,
        bedrooms: parseInt(document.getElementById('home-bedrooms').value),
        bathrooms: parseInt(document.getElementById('home-bathrooms').value),
        maxGuests: parseInt(document.getElementById('home-guests').value),
        price: parseInt(document.getElementById('home-price').value),
        amenities: Array.from(document.querySelectorAll('#host-step2 input[type="checkbox"]:checked')).map(cb => cb.value),
        submittedAt: new Date().toISOString(),
        status: 'pending_verification'
    };

    localStorage.setItem('localHavenHostData', JSON.stringify(hostData));

    // Update user as host
    if (appData.user) {
        appData.user.role = 'host';
        localStorage.setItem('localHavenUser', JSON.stringify(appData.user));
    }

    alert('✅ Your host application has been submitted!\n\nOur team will verify your information within 24-48 hours.\nYou\'ll receive an email confirmation.');
    
    showSection('host-dashboard');
}

// ============= DASHBOARDS =============
function updateDashboards() {
    updateGuestDashboard();
    updateHostDashboard();
}

function updateGuestDashboard() {
    if (!appData.user) return;

    const upcomingBookings = appData.bookings.filter(b => new Date(b.checkout) > new Date());
    const completedBookings = appData.bookings.filter(b => new Date(b.checkout) <= new Date());

    document.getElementById('upcoming-count').textContent = upcomingBookings.length;
    document.getElementById('completed-count').textContent = completedBookings.length;
    document.getElementById('loyalty-points').textContent = appData.user.loyaltyPoints || 0;

    const container = document.getElementById('guestBookingsContainer');
    if (!container) return;

    if (appData.bookings.length === 0) {
        container.innerHTML = '<div class="alert alert-info">No bookings yet. Start exploring and book your first stay!</div>';
    } else {
        container.innerHTML = appData.bookings.map(b => `
            <div class="listing-card">
                <div class="listing-content">
                    <div class="listing-title">${b.title}</div>
                    <div class="listing-location">📍 ${b.location}</div>
                    <p style="color: #666; margin: 0.5rem 0;">Host: ${b.hostName}</p>
                    
                    <div style="margin: 1rem 0; padding: 1rem; background: var(--light); border-radius: 8px;">
                        <div><strong>📅 Check-in:</strong> ${b.checkin}</div>
                        <div><strong>📅 Check-out:</strong> ${b.checkout}</div>
                        <div><strong>🌙 Nights:</strong> ${b.nights}</div>
                        <div><strong>💰 Total:</strong> ₹${b.totalPrice}</div>
                        <div><strong>Status:</strong> <span class="badge badge-success">${b.status}</span></div>
                    </div>

                    ${b.allergies.length > 0 ? `
                        <div style="margin-bottom: 1rem;">
                            <strong>🍽️ Allergies:</strong> ${b.allergies.join(', ')}
                        </div>
                    ` : ''}

                    <button class="btn-primary btn-small" onclick="writeReview(${b.id})">Write Review</button>
                    <button class="btn-danger btn-small" onclick="cancelBooking(${b.id})">Cancel</button>
                </div>
            </div>
        `).join('');
    }
}

function updateHostDashboard() {
    document.getElementById('pending-bookings').textContent = appData.bookings.length;
    document.getElementById('total-revenue').textContent = '₹' + appData.bookings.reduce((sum, b) => sum + b.totalPrice, 0);

    const container = document.getElementById('host-bookings-list');
    if (!container) return;

    if (appData.bookings.length === 0) {
        container.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #999;">No bookings yet</td></tr>';
    } else {
        container.innerHTML = appData.bookings.map(b => `
            <tr>
                <td>${b.guestName}</td>
                <td>${b.checkin} to ${b.checkout}</td>
                <td><span class="badge badge-success">${b.status}</span></td>
                <td>₹${b.totalPrice}</td>
            </tr>
        `).join('');
    }
}

function writeReview(bookingId) {
    const booking = appData.bookings.find(b => b.id === bookingId);
    if (!booking) return;

    const rating = prompt(`Rate your stay at "${booking.title}" (1-5 stars):`, '5');
    if (!rating) return;

    const numRating = parseInt(rating);
    if (isNaN(numRating) || numRating < 1 || numRating > 5) {
        alert('Please enter a number between 1 and 5');
        return;
    }

    const comment = prompt('Write your review:');
    if (!comment) return;

    const review = {
        bookingId: bookingId,
        listingId: booking.listingId,
        authorName: appData.user.name,
        authorEmail: appData.user.email,
        rating: numRating,
        comment: comment,
        date: new Date().toLocaleDateString('en-IN')
    };

    appData.reviews.push(review);
    localStorage.setItem('localHavenReviews', JSON.stringify(appData.reviews));
    alert('✅ Thank you for your review!');
    updateDashboards();
}

function cancelBooking(bookingId) {
    if (!confirm('Are you sure you want to cancel this booking?')) return;

    const bookingIndex = appData.bookings.findIndex(b => b.id === bookingId);
    if (bookingIndex !== -1) {
        const booking = appData.bookings[bookingIndex];
        appData.bookings.splice(bookingIndex, 1);
        localStorage.setItem('localHavenBookings', JSON.stringify(appData.bookings));
        alert('✅ Booking cancelled. A refund will be processed soon.');
        updateDashboards();
    }
}

function updatePricing() {
    const rate = document.getElementById('nightly-rate').value;
    const adjustment = document.getElementById('seasonal-adjustment').value;
    alert(`✅ Pricing updated!\n\nBase rate: ₹${rate}/night\nSeasonal adjustment: ${adjustment}%`);
}

// ============= UTILITY FUNCTIONS =============
window.addEventListener('load', function() {
    loadUserData();
    updateDashboards();
});
