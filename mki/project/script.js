// Global variables
let activeCard = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    setupEventListeners();
});

// Initialize animations
function initializeAnimations() {
    // Add entrance animations to cards
    const cards = document.querySelectorAll('.disaster-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Add click listeners for external links
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' && e.target.href) {
            e.preventDefault();
            window.open(e.target.href, '_blank');
        }
    });
}

// Emergency page navigation
function openEmergencyPage() {
    showLoadingAnimation();
    setTimeout(() => {
        window.open('https://rapidmapping.emergency.copernicus.eu/EMSR839/download', '_blank');
    }, 1000);
}

// Show loading animation
function showLoadingAnimation() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading-overlay';
    loadingDiv.innerHTML = `
        <div class="loading-content">
            <div class="loading-spinner"></div>
            <p>Connecting to satellite data...</p>
        </div>
    `;
    
    // Add loading styles
    const style = document.createElement('style');
    style.textContent = `
        .loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
        }
        .loading-content {
            text-align: center;
            color: white;
        }
        .loading-spinner {
            width: 50px;
            height: 50px;
            border: 3px solid rgba(255, 255, 255, 0.3);
            border-top: 3px solid #4ecdc4;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 20px;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(loadingDiv);
    
    setTimeout(() => {
        document.body.removeChild(loadingDiv);
        document.head.removeChild(style);
    }, 2000);
}

// Toggle earthquake data
function toggleEarthquakeData() {
    toggleCardContent('earthquake-content');
}

// Toggle tsunami data
function toggleTsunamiData() {
    toggleCardContent('tsunami-content');
}

// Toggle volcano data
function toggleVolcanoData() {
    toggleCardContent('volcano-content');
}

// Toggle flood data
function toggleFloodData() {
    toggleCardContent('flood-content');
}

// Toggle cyclone data
function toggleCycloneData() {
    toggleCardContent('cyclone-content');
}

// Toggle wildfire data
function toggleWildfireData() {
    toggleCardContent('wildfire-content');
}

// Toggle pandemic data
function togglePandemicData() {
    toggleCardContent('pandemic-content');
}

// Toggle industrial data
function toggleIndustrialData() {
    toggleCardContent('industrial-content');
}

// Toggle terrorism data
function toggleTerrorismData() {
    toggleCardContent('terrorism-content');
}

// Generic function to toggle card content
function toggleCardContent(contentId) {
    const content = document.getElementById(contentId);
    const allContents = document.querySelectorAll('.card-content');
    
    // Close all other contents
    allContents.forEach(c => {
        if (c.id !== contentId) {
            c.classList.remove('active');
        }
    });
    
    // Toggle current content
    content.classList.toggle('active');
    
    // Add animation effect
    if (content.classList.contains('active')) {
        content.style.animation = 'slideDown 0.3s ease';
    }
}

// Open USGS page
function openUSGSPage(event) {
    event.stopPropagation();
    showLoadingAnimation();
    setTimeout(() => {
        window.open('https://earthquake.usgs.gov/earthquakes/map/', '_blank');
    }, 1000);
}

// Open volcano page
function openVolcanoPage(event) {
    event.stopPropagation();
    showLoadingAnimation();
    setTimeout(() => {
        window.open('https://volcano.si.edu/', '_blank');
    }, 1000);
}

// Open flood details
function openFloodDetails(event, region) {
    event.stopPropagation();
    showLoadingAnimation();
    
    if (region === 'africa') {
        setTimeout(() => {
            window.open('https://reliefweb.int/report/democratic-republic-congo/west-and-central-africa-2025-monitoring-flooding-situation-21-august-2025', '_blank');
        }, 1000);
    } else {
        setTimeout(() => {
            alert('Detailed flood information for ' + region + ' is being processed...');
        }, 1000);
    }
}

// Open cyclone page
function openCyclonePage(event) {
    event.stopPropagation();
    showLoadingAnimation();
    setTimeout(() => {
        window.open('https://www.nhc.noaa.gov/cyclones/?cpac=', '_blank');
    }, 1000);
}

// Open wildfire details
function openWildfireDetails(event, region) {
    event.stopPropagation();
    showLoadingAnimation();
    setTimeout(() => {
        alert('Connecting to NASA FIRMS data for ' + region + ' wildfires...');
    }, 1000);
}

// Open industrial page
function openIndustrialPage(event) {
    event.stopPropagation();
    showLoadingAnimation();
    setTimeout(() => {
        alert('Industrial disaster monitoring system is being updated...');
    }, 1000);
}

// Open GTD page
function openGTDPage(event) {
    event.stopPropagation();
    showLoadingAnimation();
    setTimeout(() => {
        window.open('https://www.start.umd.edu/data-tools/GTD', '_blank');
    }, 1000);
}

// Add more disaster type functions as needed...

// Landslide detection function
function toggleLandslideData() {
    toggleCardContent('landslide-content');
}

// Drought detection function
function toggleDroughtData() {
    toggleCardContent('drought-content');
}

// Avalanche detection function
function toggleAvalancheData() {
    toggleCardContent('avalanche-content');
}

// Tornado detection function
function toggleTornadoData() {
    toggleCardContent('tornado-content');
}

// Heatwave detection function
function toggleHeatwaveData() {
    toggleCardContent('heatwave-content');
}

// Cold wave detection function
function toggleColdwaveData() {
    toggleCardContent('coldwave-content');
}

// Meteorite detection function
function toggleMeteoriteData() {
    toggleCardContent('meteorite-content');
}

// Sandstorm detection function
function toggleSandstormData() {
    toggleCardContent('sandstorm-content');
}

// Thunderstorm detection function
function toggleThunderstormData() {
    toggleCardContent('thunderstorm-content');
}

// Add CSS animations dynamically
const additionalStyles = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .card-content.active {
        animation: slideDown 0.3s ease;
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Add smooth scrolling behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe all disaster cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.disaster-card');
    cards.forEach(card => observer.observe(card));
});