// ===== FAKE DATA EVENTS =====
const eventsData = [
    {
        id: 1,
        title: "SoundFest Jakarta 2026",
        location: "JIExpo Kemayoran, Jakarta",
        date: "8 agustus 2026",
        time: "18:00 WIB",
        price: "Rp 200.000 - Rp 300.000",
        image: "assets/images/event1.jpg",
        description: "Festival musik terbesar di Indonesia dengan line-up artis internasional dan lokal terbaik!",
        categories: [
            { name: "VIP", price: "Rp 300.000" },
            { name: "Festival", price: "Rp 200.000" }
        ]
    },
    {
        id: 2,
        title: "Summer Music Festival",
        location: "Pantai Ancol, Jakarta",
        date: "28 september 2026",
        time: "16:00 WIB",
        price: "Rp 200.000",
        image: "assets/images/event2.jpg",
        description: "Nikmati musik summer vibes di tepi pantai dengan DJ dan band ternama!",
        categories: [
            { name: "VIP", price: "Rp 300.000" },
            { name: "Festival", price: "Rp 200.000" }
        ]
    },
    {
        id: 3,
        title: "Jakarta Night Concert",
        location: "GBK Arena, Jakarta",
        date: "10 januari 2027",
        time: "19:00 WIB",
        price: "Rp 200.000",
        image: "assets/images/event3.jpg",
        description: "Konser malam spesial dengan penampilan artis pop Indonesia terpopuler.",
        categories: [
            { name: "VIP", price: "Rp 300.000" },
            { name: "Festival", price: "Rp 200.000" }
        ]
    },
    {
        id: 4,
        title: "Indonesia Pop Party",
        location: "Tennis Indoor Senayan",
        date: "22 Mei 2027",
        time: "20:00 WIB",
        price: "Rp 200.000",
        image: "assets/images/event4.jpg",
        description: "Party musik pop terbesar dengan kolaborasi artis Indonesia dan internasional.",
        categories: [
            { name: "VIP", price: "Rp 300.000" },
            { name: "Festival", price: "Rp 200.000" }
        ]
    },
    {
        id: 5,
        title: "Vibe Music Experience",
        location: "Ecopark BSD City",
        date: "5 Jun 2027",
        time: "17:00 WIB",
        price: "Rp 200.000",
        image: "assets/images/event5.jpg",
        description: "Pengalaman musik futuristik dengan teknologi visual terkini dan line-up eksklusif.",
        categories: [
            { name: "VIP", price: "Rp 300.000" },
            { name: "Festival", price: "Rp 200.000" }
        ]
    }
];

// ===== NAVBAR MOBILE =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// ===== POPULATE EVENTS =====
function renderEvents(events, container) {
    container.innerHTML = '';
    events.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card fade-in-up';
        eventCard.innerHTML = `
            <img src="${event.image}" alt="${event.title}" loading="lazy">
            <div class="card-content">
                <h3 class="card-title">${event.title}</h3>
                <div class="card-meta">
                    <i class="fas fa-map-marker-alt"></i> ${event.location}
                </div>
                <div class="card-meta">
                    <i class="fas fa-calendar"></i> ${event.date} | ${event.time}
                </div>
                <div class="card-price">${event.price}</div>
                <a href="event-detail.html?id=${event.id}" class="btn btn-detail btn-primary">
                    <i class="fas fa-ticket-alt"></i> Detail Event
                </a>
            </div>
        `;
        container.appendChild(eventCard);
        observer.observe(eventCard);
    });
}

// ===== CURRENT PAGE DETECTION =====
function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// ===== HOME PAGE EVENTS =====
if (document.querySelector('.events-grid')) {
    const eventsGrid = document.querySelector('.events-grid');
    renderEvents(eventsData, eventsGrid);
}

// ===== EVENT PAGE =====
if (document.querySelector('.events-page .events-grid')) {
    const eventsGrid = document.querySelector('.events-page .events-grid');
    renderEvents(eventsData, eventsGrid);
}

// ===== COUNTDOWN TIMER =====
function startCountdown(targetDate) {
    const countdownElement = document.querySelector('.countdown');
    if (!countdownElement) return;

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.querySelector('.days').textContent = days;
        document.querySelector('.hours').textContent = hours;
        document.querySelector('.minutes').textContent = minutes;
        document.querySelector('.seconds').textContent = seconds;

        if (distance < 0) {
            document.querySelector('.countdown h3').textContent = 'Event Started!';
        }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ===== EVENT DETAIL PAGE =====
if (window.location.pathname.includes('event-detail.html')) {
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = parseInt(urlParams.get('id'));
    const event = eventsData.find(e => e.id === eventId);

    if (event) {
        // Set event data
        document.getElementById('event-title').textContent = event.title;
        document.getElementById('event-location').textContent = event.location;
        document.getElementById('event-date').textContent = event.date;
        document.getElementById('event-time').textContent = event.time;
        document.getElementById('event-description').textContent = event.description;
        document.querySelector('.event-banner').style.backgroundImage = `linear-gradient(45deg, rgba(138, 43, 226, 0.8), rgba(0, 212, 255, 0.8)), url(${event.image})`;

        // Render ticket categories
        const categoriesContainer = document.querySelector('.ticket-categories');
        event.categories.forEach((category, index) => {
            const categoryCard = document.createElement('div');
            categoryCard.className = 'ticket-card';
            categoryCard.innerHTML = `
                <h3>${category.name}</h3>
                <div class="ticket-price">${category.price}</div>
                <p>${category.name === 'VIP' ? 'Akses VIP Lounge + Meet & Greet' : 'Akses Area Festival'}</p>
            `;
            categoryCard.addEventListener('click', () => selectTicket(category, index));
            categoriesContainer.appendChild(categoryCard);
        });

        // Start countdown (example: 15 Feb 2026 18:00)
        const targetDate = new Date('2026-02-15T18:00:00').getTime();
        startCountdown(targetDate);
    }
}

// ===== TICKET SELECTION =====
function selectTicket(category, index) {
    document.querySelectorAll('.ticket-card').forEach((card, i) => {
        card.classList.remove('active');
        if (i === index) {
            card.classList.add('active');
        }
    });

    // Update checkout preview
    const selectedTicket = document.getElementById('selected-ticket');
    if (selectedTicket) {
        selectedTicket.textContent = `${category.name} - ${category.price}`;
    }
}

// ===== CHECKOUT FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', () => {
    // Payment method selection
    document.querySelectorAll('.payment-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.payment-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        }
    });

    setActiveNav();
});

// ===== ADMIN DASHBOARD (Fake Data) =====
if (document.querySelector('.admin-dashboard')) {
    const stats = {
        totalEvents: 25,
        totalSales: 1250,
        totalRevenue: 'Rp 1.250.000.000',
        activeUsers: 8500
    };

    document.getElementById('total-events').textContent = stats.totalEvents;
    document.getElementById('total-sales').textContent = stats.totalSales;
    document.getElementById('total-revenue').textContent = stats.totalRevenue;
    document.getElementById('active-users').textContent = stats.activeUsers.toLocaleString();
}

// ===== LOCAL STORAGE FOR TICKETS =====
function saveTicketToLocalStorage(ticketData) {
    let tickets = JSON.parse(localStorage.getItem('vibetixTickets') || '[]');
    tickets.push(ticketData);
    localStorage.setItem('vibetixTickets', JSON.stringify(tickets));
}

// ===== MY TICKET PAGE =====
if (window.location.pathname.includes('my-ticket.html')) {
    const tickets = JSON.parse(localStorage.getItem('vibetixTickets') || '[]');
    const ticketContainer = document.querySelector('.ticket-container');
    
    if (tickets.length > 0) {
        const latestTicket = tickets[tickets.length - 1];
        document.getElementById('ticket-event').textContent = latestTicket.event;
        document.getElementById('ticket-category').textContent = latestTicket.category;
        document.getElementById('ticket-user').textContent = latestTicket.user;
        document.getElementById('ticket-date').textContent = latestTicket.date;
    } else {
        ticketContainer.innerHTML = '<p style="text-align: center; color: #888;">Belum ada tiket. <a href="event.html">Beli tiket sekarang!</a></p>';
    }
}

// ===== SEARCH FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const filteredEvents = eventsData.filter(event => 
                event.title.toLowerCase().includes(searchTerm) ||
                event.location.toLowerCase().includes(searchTerm)
            );
            const eventsGrid = document.querySelector('.events-grid');
            renderEvents(filteredEvents, eventsGrid);
        });
    }
    // ===== TICKET MANAGEMENT FUNCTIONS =====
// Simpan tiket ke LocalStorage
function saveTicketToLocalStorage(ticketData) {
    let tickets = JSON.parse(localStorage.getItem('vibetixTickets') || '[]');
    tickets.push({
        id: Date.now(),
        ...ticketData
    });
    localStorage.setItem('vibetixTickets', JSON.stringify(tickets));
    console.log('Tiket disimpan:', ticketData);
}

// Render semua tiket di My Tickets
function renderMyTickets() {
    const ticketContainer = document.getElementById('ticketContainer');
    if (!ticketContainer) return;

    const tickets = JSON.parse(localStorage.getItem('vibetixTickets') || '[]');
    
    if (tickets.length === 0) {
        ticketContainer.innerHTML = `
            <div style="text-align: center; padding: 4rem 2rem; color: rgba(255,255,255,0.6);">
                <i class="fas fa-ticket-alt" style="font-size: 5rem; margin-bottom: 2rem; opacity: 0.5;"></i>
                <h3>Belum ada tiket</h3>
                <p>Tiket kamu akan muncul di sini setelah pembelian berhasil.</p>
                <a href="event.html" class="btn btn-primary" style="margin-top: 2rem;">
                    <i class="fas fa-search"></i> Cari Event
                </a>
            </div>
        `;
        return;
    }

    ticketContainer.innerHTML = tickets.map(ticket => `
        <div class="ticket fade-in-up">
            <div class="ticket-header">
                <div>
                    <i class="fas fa-ticket-alt" style="color: #8a2be2; font-size: 2rem;"></i>
                    <span>E-Ticket</span>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 0.8rem; opacity: 0.7;">${ticket.date}</div>
                    <div style="font-weight: 600; color: #00d4ff;">#${ticket.id.toString().slice(-6)}</div>
                </div>
            </div>
            
            <div class="qr-code">
                <i class="fas fa-qrcode" style="font-size: 3rem;"></i>
            </div>
            
            <div class="ticket-info">
                <h2>${ticket.event}</h2>
                <div class="ticket-category">${ticket.category}</div>
                <div style="margin: 1rem 0; color: rgba(255,255,255,0.8);">
                    <i class="fas fa-user"></i> ${ticket.user}
                </div>
                <div style="color: rgba(255,255,255,0.8);">
                    <i class="fas fa-receipt"></i> ${ticket.total}
                </div>
            </div>
            
            <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem; padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1);">
                <button class="btn btn-primary" onclick="downloadTicket(${ticket.id})" style="padding: 0.8rem 1.5rem;">
                    <i class="fas fa-download"></i> Download
                </button>
                <button class="btn btn-secondary" onclick="shareTicket(${ticket.id})" style="padding: 0.8rem 1.5rem;">
                    <i class="fas fa-share"></i> Share
                </button>
            </div>
        </div>
    `).join('');
}

// Download ticket function
function downloadTicket(ticketId) {
    alert('📱 Tiket akan diunduh ke galeri kamu!\n(Tidak tersedia di browser demo)');
}

// Share ticket function
function shareTicket(ticketId) {
    if (navigator.share) {
        navigator.share({
            title: 'VibeTix E-Ticket',
            text: 'Cek tiket konser saya!',
            url: window.location.href
        });
    } else {
        alert('📱 Bagikan tiket kamu via WhatsApp/Telegram!');
    }
}
});