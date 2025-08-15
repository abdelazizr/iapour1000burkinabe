// #IAPour1000Burkinabe - Video Manager Component

class VideoManager {
    constructor() {
        this.videos = this.loadVideos();
        this.filteredVideos = [...this.videos];
        this.currentPage = 1;
        this.videosPerPage = 9;
        this.elements = this.getElements();
        this.filters = {
            search: '',
            topic: '',
            date: ''
        };
        this.init();
    }
    
    // Initialize video manager
    init() {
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
    loadVideos() {
        try {
            const stored = localStorage.getItem('iapour1000_videos');
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (error) {
            console.warn('Error loading videos data:', error);
        }
        
        // Return default videos
        return this.getDefaultVideos();
    }
    
    // Get default video data
    getDefaultVideos() {
        return [
            {
                id: 'dQw4w9WgXcQ', // Placeholder YouTube ID
                title: 'Introduction aux Bases de l\'Intelligence Artificielle',
                date: '2025-01-10',
                topic: 'basics',
                duration: '1h 45min',
                views: 234,
                description: 'Une introduction complète aux concepts fondamentaux de l\'IA, parfaite pour les débutants.',
                instructor: 'Dr. Aminata Traoré',
                thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                tags: ['IA', 'débutant', 'introduction', 'concepts']
            },
            {
                id: 'dQw4w9WgXcQ',
                title: 'Applications Pratiques de l\'IA dans l\'Agriculture',
                date: '2025-01-15',
                topic: 'applications',
                duration: '2h 10min',
                views: 189,
                description: 'Découvrez comment l\'IA transforme l\'agriculture moderne au Burkina Faso.',
                instructor: 'Ing. Boukary Ouédraogo',
                thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                tags: ['agriculture', 'applications', 'pratique', 'innovation']
            },
            {
                id: 'dQw4w9WgXcQ',
                title: 'Éthique et IA Responsable',
                date: '2025-01-20',
                topic: 'ethics',
                duration: '1h 30min',
                views: 156,
                description: 'Les enjeux éthiques de l\'intelligence artificielle et comment développer une IA responsable.',
                instructor: 'Prof. Fatou Barro',
                thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                tags: ['éthique', 'responsabilité', 'société', 'valeurs']
            },
            {
                id: 'dQw4w9WgXcQ',
                title: 'Outils d\'IA Gratuits pour Débutants',
                date: '2024-12-28',
                topic: 'tools',
                duration: '2h 25min',
                views: 312,
                description: 'Présentation des meilleurs outils d\'IA gratuits et accessibles pour commencer.',
                instructor: 'Moussa Kaboré',
                thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                tags: ['outils', 'gratuit', 'pratique', 'débutant']
            },
            {
                id: 'dQw4w9WgXcQ',
                title: 'Machine Learning Expliqué Simplement',
                date: '2024-12-15',
                topic: 'basics',
                duration: '1h 55min',
                views: 278,
                description: 'Comprendre le machine learning sans jargon technique complexe.',
                instructor: 'Dr. Salif Sawadogo',
                thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                tags: ['machine learning', 'apprentissage', 'algorithmes', 'simple']
            },
            {
                id: 'dQw4w9WgXcQ',
                title: 'IA et Entrepreneuriat en Afrique',
                date: '2024-12-08',
                topic: 'applications',
                duration: '2h 05min',
                views: 201,
                description: 'Comment créer une startup IA en Afrique : défis et opportunités.',
                instructor: 'Aïcha Compaoré',
                thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                tags: ['entrepreneuriat', 'startup', 'afrique', 'business']
            },
            {
                id: 'dQw4w9WgXcQ',
                title: 'Traitement du Langage Naturel (NLP)',
                date: '2024-11-30',
                topic: 'basics',
                duration: '1h 40min',
                views: 167,
                description: 'Introduction au traitement automatique du langage naturel et ses applications.',
                instructor: 'Dr. Rasmané Ouédraogo',
                thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                tags: ['NLP', 'langage', 'traitement', 'automatique']
            },
            {
                id: 'dQw4w9WgXcQ',
                title: 'IA dans l\'Éducation : Révolution Pédagogique',
                date: '2024-11-22',
                topic: 'applications',
                duration: '1h 50min',
                views: 143,
                description: 'Comment l\'IA transforme l\'éducation et l\'apprentissage personnalisé.',
                instructor: 'Mme Mariam Zongo',
                thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                tags: ['éducation', 'apprentissage', 'pédagogie', 'personnalisation']
            },
            {
                id: 'dQw4w9WgXcQ',
                title: 'Projet Pratique : Chatbot Simple',
                date: '2024-11-15',
                topic: 'tools',
                duration: '2h 30min',
                views: 289,
                description: 'Créer son premier chatbot étape par étape avec des outils gratuits.',
                instructor: 'Abdoul Karim Sana',
                thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                tags: ['chatbot', 'projet', 'pratique', 'création']
            }
        ];
    }
    
    // Save videos to localStorage
    saveVideos() {
        try {
            localStorage.setItem('iapour1000_videos', JSON.stringify(this.videos));
            return true;
        } catch (error) {
            console.error('Error saving videos:', error);
            return false;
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
        // Update view count locally
        video.views++;
        this.saveVideos();
        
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
    
    // Add new video
    addVideo(videoData) {
        const video = {
            id: videoData.id,
            title: videoData.title,
            date: videoData.date || new Date().toISOString().split('T')[0],
            topic: videoData.topic || 'basics',
            duration: videoData.duration || '1h 30min',
            views: videoData.views || 0,
            description: videoData.description || '',
            instructor: videoData.instructor || 'Équipe #IAPour1000Burkinabe',
            thumbnail: videoData.thumbnail || `https://img.youtube.com/vi/${videoData.id}/maxresdefault.jpg`,
            tags: videoData.tags || []
        };
        
        this.videos.unshift(video); // Add to beginning
        this.saveVideos();
        this.applyFilters();
        
        return video;
    }
    
    // Remove video
    removeVideo(videoId) {
        const index = this.videos.findIndex(v => v.id === videoId);
        if (index >= 0) {
            this.videos.splice(index, 1);
            this.saveVideos();
            this.applyFilters();
            return true;
        }
        return false;
    }
    
    // Get video statistics
    getStatistics() {
        const totalViews = this.videos.reduce((sum, v) => sum + v.views, 0);
        const topicCounts = {};
        
        this.videos.forEach(video => {
            topicCounts[video.topic] = (topicCounts[video.topic] || 0) + 1;
        });
        
        return {
            totalVideos: this.videos.length,
            totalViews: totalViews,
            averageViews: Math.round(totalViews / this.videos.length),
            topicDistribution: topicCounts,
            mostPopular: this.videos.reduce((prev, current) => 
                (prev.views > current.views) ? prev : current
            )
        };
    }
    
    // Search videos by query
    searchVideos(query) {
        this.filters.search = query.toLowerCase();
        if (this.elements.videoSearch) {
            this.elements.videoSearch.value = query;
        }
        this.applyFilters();
    }
    
    // Export videos data
    exportVideos() {
        const dataStr = JSON.stringify(this.videos, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `iapour1000_videos_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
    }
    
    // Import videos data
    importVideos(jsonData) {
        try {
            const importedVideos = JSON.parse(jsonData);
            if (Array.isArray(importedVideos)) {
                this.videos = importedVideos;
                this.saveVideos();
                this.applyFilters();
                return true;
            }
        } catch (error) {
            console.error('Error importing videos:', error);
        }
        return false;
    }
}

// Initialize video manager when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    window.videoManager = new VideoManager();
});

// Export for use in admin panel
window.VideoManager = VideoManager;