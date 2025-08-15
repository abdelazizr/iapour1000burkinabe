// #IAPour1000Burkinabe - Video Manager Component

class VideoManager {
    constructor() {
        this.videos = [];
        this.filteredVideos = [];
        this.currentPage = 1;
        this.videosPerPage = 9;
        this.elements = this.getElements();
        this.filters = {
            search: '',
            topic: '',
            date: ''
        };
    }
    
    // Initialize video manager
    async init() {
        await this.loadVideos();
        this.filteredVideos = [...this.videos];
        this.setupEventListeners();
        this.render();
        console.log('🎥 Video Manager initialized');
    }
    
    // Get DOM elements
    getElements() {
        return {
            videosGrid: document.getElementById('videosGrid'),
            videoSearch: document.getElementById('videoSearch'),
            topicFilter: document.getElementById('topicFilter'),
            dateFilter: document.getElementById('dateFilter'),
            loadMoreVideos: document.getElementById('loadMoreVideos')
        };
    }
    
    // Load videos data
    async loadVideos() {
        try {
            const response = await fetch('data/videos.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.videos = await response.json();
        } catch (error) {
            console.warn('Error loading videos data:', error);
            this.videos = [];
        }
    }
    
    // Setup event listeners
    setupEventListeners() {
        // Search input
        if (this.elements.videoSearch) {
            this.elements.videoSearch.addEventListener('input', 
                this.debounce((e) => {
                    this.filters.search = e.target.value.toLowerCase();
                    this.applyFilters();
                }, 300)
            );
        }
        
        // Topic filter
        if (this.elements.topicFilter) {
            this.elements.topicFilter.addEventListener('change', (e) => {
                this.filters.topic = e.target.value;
                this.applyFilters();
            });
        }
        
        // Date filter
        if (this.elements.dateFilter) {
            this.elements.dateFilter.addEventListener('change', (e) => {
                this.filters.date = e.target.value;
                this.applyFilters();
            });
        }
        
        // Load more button
        if (this.elements.loadMoreVideos) {
            this.elements.loadMoreVideos.addEventListener('click', () => {
                this.loadMoreVideos();
            });
        }
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.target.closest('.videos-section')) {
                switch(e.key) {
                    case '/':
                        e.preventDefault();
                        if (this.elements.videoSearch) {
                            this.elements.videoSearch.focus();
                        }
                        break;
                    case 'Escape':
                        if (this.elements.videoSearch) {
                            this.elements.videoSearch.blur();
                        }
                        break;
                }
            }
        });
    }
    
    // Apply filters to videos
    applyFilters() {
        this.filteredVideos = this.videos.filter(video => {
            // Search filter
            if (this.filters.search) {
                const searchTerm = this.filters.search;
                const searchableText = `${video.title} ${video.description} ${video.instructor} ${video.tags.join(' ')}`.toLowerCase();
                if (!searchableText.includes(searchTerm)) {
                    return false;
                }
            }
            
            // Topic filter
            if (this.filters.topic && video.topic !== this.filters.topic) {
                return false;
            }
            
            // Date filter
            if (this.filters.date) {
                if (!video.date.startsWith(this.filters.date)) {
                    return false;
                }
            }
            
            return true;
        });
        
        // Reset pagination
        this.currentPage = 1;
        this.render();
        
        // Announce results to screen readers
        const announcer = document.getElementById('announcer');
        if (announcer) {
            announcer.textContent = `${this.filteredVideos.length} vidéo(s) trouvée(s)`;
        }
    }
    
    // Render videos
    render() {
        if (!this.elements.videosGrid) return;
        
        const startIndex = 0;
        const endIndex = this.currentPage * this.videosPerPage;
        const videosToShow = this.filteredVideos.slice(startIndex, endIndex);
        
        if (videosToShow.length === 0) {
            this.renderEmptyState();
            return;
        }
        
        this.elements.videosGrid.innerHTML = '';
        
        videosToShow.forEach(video => {
            const videoElement = this.createVideoElement(video);
            this.elements.videosGrid.appendChild(videoElement);
        });
        
        // Update load more button
        this.updateLoadMoreButton();
        
        // Add lazy loading for video thumbnails
        this.setupLazyLoading();
    }
    
    // Create video element
    createVideoElement(video) {
        const videoItem = document.createElement('div');
        videoItem.className = 'video-item fade-in';
        videoItem.setAttribute('data-topic', video.topic);
        videoItem.setAttribute('data-date', video.date);
        
        videoItem.innerHTML = `
            <div class="video-thumbnail">
                <iframe 
                    src="https://www.youtube.com/embed/${video.id}" 
                    title="${this.escapeHtml(video.title)}"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                    loading="lazy">
                </iframe>
                <div class="video-overlay">
                    <span class="play-icon">▶</span>
                </div>
            </div>
            <div class="video-info">
                <h3 class="video-title">${this.escapeHtml(video.title)}</h3>
                <p class="video-date">${this.formatDate(video.date)}</p>
                <p class="video-duration">${video.duration}</p>
                <p class="video-views">${video.views} vues</p>
                <p class="video-instructor">Par ${this.escapeHtml(video.instructor)}</p>
            </div>
        `;
        
        // Add click handler for analytics
        videoItem.addEventListener('click', () => {
            this.trackVideoClick(video);
        });
        
        // Add keyboard support
        videoItem.setAttribute('tabindex', '0');
        videoItem.setAttribute('role', 'button');
        videoItem.setAttribute('aria-label', `Regarder la vidéo: ${video.title}`);
        
        videoItem.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.playVideo(video);
            }
        });
        
        return videoItem;
    }
    
    // Render empty state
    renderEmptyState() {
        this.elements.videosGrid.innerHTML = `
            <div class="empty-state">
                <h3>Aucune vidéo trouvée</h3>
                <p>Essayez de modifier vos critères de recherche ou de filtrage.</p>
                <button class="btn-secondary" onclick="window.videoManager.clearFilters()">
                    Effacer les filtres
                </button>
            </div>
        `;
        
        // Hide load more button
        if (this.elements.loadMoreVideos) {
            this.elements.loadMoreVideos.style.display = 'none';
        }
    }
    
    // Update load more button
    updateLoadMoreButton() {
        if (!this.elements.loadMoreVideos) return;
        
        const totalShown = this.currentPage * this.videosPerPage;
        const hasMore = totalShown < this.filteredVideos.length;
        
        if (hasMore) {
            this.elements.loadMoreVideos.style.display = 'block';
            this.elements.loadMoreVideos.textContent = `Charger Plus (${this.filteredVideos.length - totalShown} restantes)`;
        } else {
            this.elements.loadMoreVideos.style.display = 'none';
        }
    }
    
    // Load more videos
    loadMoreVideos() {
        this.currentPage++;
        
        const startIndex = (this.currentPage - 1) * this.videosPerPage;
        const endIndex = this.currentPage * this.videosPerPage;
        const newVideos = this.filteredVideos.slice(startIndex, endIndex);
        
        newVideos.forEach(video => {
            const videoElement = this.createVideoElement(video);
            this.elements.videosGrid.appendChild(videoElement);
        });
        
        this.updateLoadMoreButton();
        this.setupLazyLoading();
        
        // Smooth scroll to new content
        const newContent = this.elements.videosGrid.lastElementChild;
        if (newContent) {
            newContent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
    
    // Setup lazy loading for iframes
    setupLazyLoading() {
        const iframes = this.elements.videosGrid.querySelectorAll('iframe[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const iframe = entry.target;
                        // Iframe will load automatically due to loading="lazy"
                        observer.unobserve(iframe);
                    }
                });
            }, {
                rootMargin: '50px'
            });
            
            iframes.forEach(iframe => observer.observe(iframe));
        }
    }
    
    // Play video (open in new tab)
    playVideo(video) {
        const url = `https://www.youtube.com/watch?v=${video.id}`;
        window.open(url, '_blank', 'noopener,noreferrer');
        
        this.trackVideoClick(video);
    }
    
    // Track video click for analytics
    trackVideoClick(video) {
        // Track with analytics if available
        if (typeof gtag !== 'undefined') {
            gtag('event', 'video_play', {
                video_id: video.id,
                video_title: video.title,
                video_topic: video.topic
            });
        }
        
        console.log(`📹 Video played: ${video.title}`);
    }
    
    // Clear all filters
    clearFilters() {
        this.filters = { search: '', topic: '', date: '' };
        
        if (this.elements.videoSearch) this.elements.videoSearch.value = '';
        if (this.elements.topicFilter) this.elements.topicFilter.value = '';
        if (this.elements.dateFilter) this.elements.dateFilter.value = '';
        
        this.applyFilters();
        
        if (window.IAPour1000Utils) {
            window.IAPour1000Utils.showToast('Filtres effacés', 'info', 2000);
        }
    }
    
    // Format date for display
    formatDate(dateStr) {
        const date = new Date(dateStr + 'T00:00:00');
        return new Intl.DateTimeFormat('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(date);
    }
    
    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Initialize video manager when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    const videoManager = new VideoManager();
    videoManager.init();
});