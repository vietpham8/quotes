// Enhanced application with database
let database = {};
let quotes = {};
let categories = {};
let currentCategory = 'all';
let animationInterval;
let isAnimating = true;
let displayedQuotes = new Set();
let activeQuotes = []; // Track active quotes on screen
let settings = {};
let currentFilter = '';
let searchTerm = '';
let usedPositions = []; // Track used positions for better distribution

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Load database from storage
    database = QuotesDatabase.getDatabase();
    quotes = QuotesDatabase.getQuotes();
    categories = QuotesDatabase.getCategories();
    settings = QuotesDatabase.getSettings();

    // Update category buttons
    updateCategoryButtons();

    // Start animation
    startAnimation();

    // Add initial quotes more slowly and spread out
    setTimeout(addRandomQuote, 2000);
    setTimeout(addRandomQuote, 7000);
    setTimeout(addRandomQuote, 12000);

    // Setup event listeners
    setupEventListeners();
}

function setupEventListeners() {
    // Import file handler
    document.getElementById('importFile').addEventListener('change', handleFileImport);

    // Form submission
    document.getElementById('addQuoteForm').addEventListener('submit', handleFormSubmit);

    // Window resize handler
    window.addEventListener('resize', handleWindowResize);
}

// Core quote functions
function getAllQuotes() {
    let allQuotes = [];
    for (let category in quotes) {
        allQuotes = allQuotes.concat(quotes[category].map(q => ({...q, category})));
    }
    return allQuotes;
}

function getRandomQuote() {
    let availableQuotes;
    if (currentCategory === 'all') {
        availableQuotes = getAllQuotes();
    } else {
        availableQuotes = quotes[currentCategory]?.map(q => ({...q, category: currentCategory})) || [];
    }

    if (availableQuotes.length === 0) return null;

    const randomIndex = Math.floor(Math.random() * availableQuotes.length);
    return availableQuotes[randomIndex];
}

function createQuoteElement(quote) {
    const quoteElement = document.createElement('div');
    quoteElement.className = 'cloud-quote';

    // Get optimal position with better distribution
    const position = getOptimalPosition();
    quoteElement.style.left = position.x + 'px';
    quoteElement.style.top = position.y + 'px';

    // Add random initial rotation for natural look
    const initialRotation = (Math.random() - 0.5) * 4; // -2 to +2 degrees
    quoteElement.style.transform = `rotate(${initialRotation}deg)`;

    quoteElement.innerHTML = `
        <div class="quote-category">${getCategoryName(quote.category)}</div>
        <div class="quote-text">"${quote.text}"</div>
        <div class="quote-author">— ${quote.author}</div>
    `;

    // Add drift animation
    addCloudDrift(quoteElement);

    quoteElement.onclick = () => {
        removeQuoteElement(quoteElement);
    };

    return quoteElement;
}

// Improved positioning system for better distribution
function getOptimalPosition() {
    const containerRect = document.getElementById('quotesContainer').getBoundingClientRect();
    const quoteWidth = 420; // max-width from CSS
    const quoteHeight = 200; // estimated height

    const availableWidth = containerRect.width - quoteWidth - 40; // padding
    const availableHeight = containerRect.height - quoteHeight - 40;

    let attempts = 0;
    let position;

    do {
        position = {
            x: Math.random() * availableWidth + 20,
            y: Math.random() * availableHeight + 20
        };
        attempts++;
    } while (attempts < 10 && isPositionTooClose(position, quoteWidth, quoteHeight));

    // Store this position to avoid clustering
    usedPositions.push({...position, timestamp: Date.now()});

    // Clean old positions (older than 30 seconds)
    usedPositions = usedPositions.filter(pos => Date.now() - pos.timestamp < 30000);

    return position;
}

// Check if position is too close to existing quotes
function isPositionTooClose(newPos, width, height) {
    const minDistance = 150; // minimum distance between quotes

    return usedPositions.some(pos => {
        const distance = Math.sqrt(
            Math.pow(newPos.x - pos.x, 2) + Math.pow(newPos.y - pos.y, 2)
        );
        return distance < minDistance;
    });
}

// Add natural cloud drift animation
function addCloudDrift(element) {
    const driftDistance = 30 + Math.random() * 40; // 30-70px drift
    const driftAngle = Math.random() * 360; // random direction
    const driftDuration = settings.driftSpeed || 30000; // 30 seconds

    const deltaX = Math.cos(driftAngle * Math.PI / 180) * driftDistance;
    const deltaY = Math.sin(driftAngle * Math.PI / 180) * driftDistance;

    // Apply drift animation
    setTimeout(() => {
        if (element.parentNode) {
            element.style.transition = `transform ${driftDuration}ms ease-in-out`;
            const currentTransform = element.style.transform || 'rotate(0deg)';
            element.style.transform = `${currentTransform} translate(${deltaX}px, ${deltaY}px)`;
        }
    }, 1000); // Start drift after 1 second
}

function removeQuoteElement(element) {
    // Remove from tracking immediately
    activeQuotes = activeQuotes.filter(q => q.element !== element);

    // Gentle removal animation
    element.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
    element.style.opacity = '0';
    element.style.transform += ' scale(0.8) rotate(5deg)';

    setTimeout(() => {
        if (element.parentNode) {
            element.parentNode.removeChild(element);
        }
    }, 1000);
}

function getCategoryName(category) {
    return categories[category]?.name || category;
}

function getCategoryIcon(category) {
    return categories[category]?.icon || '📝';
}

function updateCategoryButtons() {
    const container = document.getElementById('categoryOptions');
    container.innerHTML = '';

    // Add category buttons to dropdown
    for (const [key, category] of Object.entries(categories)) {
        const btn = document.createElement('div');
        btn.className = 'category-btn';
        btn.textContent = `${category.icon} ${category.name}`;
        btn.onclick = () => setCategory(key);
        container.appendChild(btn);
    }
}

function addRandomQuote() {
    // Check if we have too many quotes on screen
    if (activeQuotes.length >= (settings.maxQuotesOnScreen || 8)) {
        return; // Don't add more quotes
    }

    const quote = getRandomQuote();
    if (!quote) return;

    const container = document.getElementById('quotesContainer');
    const quoteElement = createQuoteElement(quote);

    // Track this quote
    const quoteData = {
        element: quoteElement,
        quote: quote,
        timestamp: Date.now()
    };
    activeQuotes.push(quoteData);

    container.appendChild(quoteElement);

    // Auto-remove quote after specified time with gentle fade
    setTimeout(() => {
        removeQuoteWithFade(quoteElement);
    }, settings.quoteLifetime || 15000);
}

function removeQuoteWithFade(element) {
    if (!element.parentNode) return;

    // Gentle fade out animation
    element.style.transition = 'opacity 2s ease-out, transform 2s ease-out';
    element.style.opacity = '0';
    element.style.transform += ' scale(0.9) translateY(20px)';

    setTimeout(() => {
        if (element.parentNode) {
            element.parentNode.removeChild(element);
            // Remove from active quotes tracking
            activeQuotes = activeQuotes.filter(q => q.element !== element);
        }
    }, 2000);
}

// Category management
function setCategory(category) {
    currentCategory = category;

    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Set active state
    const allBtn = document.querySelector('.category-btn[onclick*="all"]');
    if (category === 'all' && allBtn) {
        allBtn.classList.add('active');
    } else {
        event.target.classList.add('active');
    }

    // Update cloud icon to show current category
    updateCategoryCloudIcon(category);

    // Clear existing quotes
    clearQuotes();
}

// Enhanced UI functions
function updateCategoryCloudIcon(category) {
    const cloudIcon = document.querySelector('.category-cloud .cloud-icon');
    if (category === 'all') {
        cloudIcon.textContent = '🏷️';
    } else {
        cloudIcon.textContent = categories[category]?.icon || '🏷️';
    }
}

// Animation controls
function toggleAnimation() {
    const btn = document.getElementById('playPauseBtn');
    const icon = btn.querySelector('.control-icon');
    const text = btn.querySelector('.control-text');

    if (isAnimating) {
        clearInterval(animationInterval);
        icon.textContent = '▶️';
        text.textContent = 'Tiếp tục';
        isAnimating = false;
    } else {
        startAnimation();
        icon.textContent = '⏸️';
        text.textContent = 'Dừng/Tạm dừng';
        isAnimating = true;
    }
}

function startAnimation() {
    // Use dynamic timing based on current quote count
    const baseSpeed = settings.animationSpeed || 5000;
    const currentSpeed = Math.max(baseSpeed, baseSpeed + (activeQuotes.length * 1000)); // Slower when more quotes

    animationInterval = setInterval(addRandomQuote, currentSpeed);

    // Adjust speed periodically based on quote count
    setTimeout(() => {
        if (isAnimating) {
            clearInterval(animationInterval);
            startAnimation(); // Restart with new timing
        }
    }, currentSpeed * 3); // Recheck after 3 intervals
}

function clearQuotes() {
    // Security confirmation before clearing screen
    const currentQuoteCount = document.querySelectorAll('.cloud-quote').length;

    if (currentQuoteCount === 0) {
        alert('Không có quotes nào trên màn hình để xóa.');
        return;
    }

    // Create confirmation dialog
    const confirmationCode = Math.floor(1000 + Math.random() * 9000); // Random 4-digit code
    const userInput = prompt(
        `⚠️ XÁC NHẬN XÓA TẤT CẢ QUOTES TRÊN MÀN HÌNH\n\n` +
        `Bạn đang chuẩn bị xóa ${currentQuoteCount} quotes đang hiển thị.\n` +
        `(Lưu ý: Chỉ xóa hiển thị, không xóa database)\n\n` +
        `Nhập mã xác nhận để tiếp tục: ${confirmationCode}`
    );

    if (userInput === null) {
        // User clicked Cancel
        return;
    }

    if (userInput !== confirmationCode.toString()) {
        alert('❌ Mã xác nhận không đúng. Hủy thao tác xóa.');
        return;
    }

    // Proceed with clearing
    const container = document.getElementById('quotesContainer');

    // Clear tracking arrays
    activeQuotes = [];
    usedPositions = [];

    // Gentle clear animation for all quotes
    const quotes = container.querySelectorAll('.cloud-quote');
    quotes.forEach((quote, index) => {
        setTimeout(() => {
            if (quote.parentNode) {
                quote.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
                quote.style.opacity = '0';
                quote.style.transform += ' scale(0.7) translateY(50px)';

                setTimeout(() => {
                    if (quote.parentNode) {
                        quote.parentNode.removeChild(quote);
                    }
                }, 1000);
            }
        }, index * 200); // Stagger the clearing animation
    });

    console.log(`✅ Đã xóa ${currentQuoteCount} quotes khỏi màn hình (database vẫn an toàn)`);
}

// Quote management
function addNewQuote() {
    openAdmin();
    showTab('add');
}

// Share functionality
function shareQuote() {
    const quote = getRandomQuote();
    if (!quote) {
        alert('Không có quote nào để chia sẻ!');
        return;
    }

    const shareText = `"${quote.text}" — ${quote.author}`;
    const shareUrl = window.location.href;

    if (navigator.share) {
        navigator.share({
            title: 'Quotes Đám Mây',
            text: shareText,
            url: shareUrl
        }).catch(console.error);
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(`${shareText}\n\nXem thêm tại: ${shareUrl}`)
            .then(() => alert('Đã sao chép quote vào clipboard!'))
            .catch(() => {
                // Final fallback: show in prompt
                prompt('Sao chép quote này:', `${shareText}\n\nXem thêm tại: ${shareUrl}`);
            });
    }
}

// Admin panel functions
function openAdmin() {
    document.getElementById('adminModal').style.display = 'block';

    // Ensure first tab is active and visible
    showTab('add');

    // Load initial content
    updateCategorySelect();
}

function closeAdmin() {
    document.getElementById('adminModal').style.display = 'none';
}

function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
    });

    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName + 'Tab').style.display = 'block';

    // Add active class to clicked button
    event.target.classList.add('active');

    // Load content based on tab
    if (tabName === 'manage') {
        loadQuotesList();
    }
}

function handleFormSubmit(e) {
    e.preventDefault();

    const text = document.getElementById('newQuoteText').value.trim();
    const author = document.getElementById('newQuoteAuthor').value.trim();
    const category = document.getElementById('newQuoteCategory').value;

    if (!text || !author) {
        alert('Vui lòng điền đầy đủ thông tin!');
        return;
    }

    const newQuote = { text, author };
    const success = QuotesDatabase.addQuote(category, newQuote);

    if (success) {
        // Refresh data
        quotes = QuotesDatabase.getQuotes();

        // Reset form
        document.getElementById('addQuoteForm').reset();

        alert('Đã thêm quote mới thành công!');
        loadQuotesList();
        updateCategorySelect();
    } else {
        alert('Lỗi khi thêm quote!');
    }
}

function loadQuotesList() {
    const container = document.getElementById('quotesList');
    container.innerHTML = '';

    for (const category in quotes) {
        const categoryDiv = document.createElement('div');
        categoryDiv.innerHTML = `<h3>${getCategoryName(category)} (${quotes[category].length})</h3>`;

        quotes[category].forEach(quote => {
            const quoteDiv = document.createElement('div');
            quoteDiv.className = 'quote-item';
            quoteDiv.innerHTML = `
                <div class="quote-text">"${quote.text}"</div>
                <div class="quote-author">— ${quote.author}</div>
                <div class="quote-item-actions">
                    <button class="btn-small" onclick="editQuote('${category}', '${quote.id}')">Sửa</button>
                    <button class="btn-small delete" onclick="deleteQuote('${category}', '${quote.id}')">Xóa</button>
                </div>
            `;
            categoryDiv.appendChild(quoteDiv);
        });

        container.appendChild(categoryDiv);
    }
}

function deleteQuote(category, quoteId) {
    if (!confirm('Bạn có chắc muốn xóa quote này?')) return;

    const success = QuotesDatabase.deleteQuote(category, quoteId);
    if (success) {
        quotes = QuotesDatabase.getQuotes();
        loadQuotesList();
        alert('Đã xóa quote thành công!');
    } else {
        alert('Lỗi khi xóa quote!');
    }
}

function editQuote(category, quoteId) {
    const quote = quotes[category]?.find(q => q.id === quoteId);
    if (!quote) return;

    const newText = prompt('Sửa nội dung quote:', quote.text);
    if (newText === null) return;

    const newAuthor = prompt('Sửa tác giả:', quote.author);
    if (newAuthor === null) return;

    const updatedQuote = {
        text: newText.trim(),
        author: newAuthor.trim()
    };

    const success = QuotesDatabase.updateQuote(category, quoteId, updatedQuote);
    if (success) {
        quotes = QuotesDatabase.getQuotes();
        loadQuotesList();
        alert('Đã cập nhật quote thành công!');
    } else {
        alert('Lỗi khi cập nhật quote!');
    }
}

// Export/Import functions
function exportQuotes() {
    const data = QuotesStorage.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `quotes-cloud-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
}

function handleFileImport(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const success = QuotesStorage.importData(e.target.result);
            if (success) {
                quotes = QuotesStorage.getQuotes();
                settings = QuotesStorage.getSettings();
                alert('Đã nhập dữ liệu thành công!');
                loadQuotesList();
            } else {
                alert('Lỗi khi nhập dữ liệu!');
            }
        } catch (error) {
            alert('Lỗi: File không đúng định dạng!');
        }
    };
    reader.readAsText(file);

    // Reset input
    e.target.value = '';
}

function resetToDefault() {
    // Enhanced security for database reset
    const stats = QuotesDatabase.getStatistics();

    if (!confirm(`⚠️ XÁC NHẬN KHÔI PHỤC DỮ LIỆU MẶC ĐỊNH\n\nHành động này sẽ XÓA VĨNH VIỄN:\n• ${stats.totalQuotes} quotes\n• ${stats.totalCategories} chủ đề\n• Tất cả dữ liệu cá nhân\n\nBạn có CHẮC CHẮN muốn tiếp tục?`)) {
        return;
    }

    // Second confirmation with type confirmation
    const confirmText = 'XOA DU LIEU';
    const userInput = prompt(
        `🔒 XÁC NHẬN LẦN CUỐI\n\nĐể tiếp tục, hãy gõ chính xác: ${confirmText}\n\n(Chữ hoa, không dấu)`
    );

    if (userInput !== confirmText) {
        alert('❌ Text xác nhận không đúng. Đã hủy thao tác reset.');
        return;
    }

    const success = QuotesDatabase.resetToDefault();
    if (success) {
        database = QuotesDatabase.getDatabase();
        quotes = QuotesDatabase.getQuotes();
        categories = QuotesDatabase.getCategories();
        settings = QuotesDatabase.getSettings();

        updateCategoryButtons();
        updateCategorySelect();
        alert('✅ Đã khôi phục về dữ liệu mặc định!\n\nTrang sẽ tự động reload...');

        // Auto reload to ensure clean state
        setTimeout(() => {
            window.location.reload();
        }, 2000);

        loadQuotesList();
        loadCategoriesList();
        loadStatistics();
    } else {
        alert('❌ Lỗi khi khôi phục dữ liệu!');
    }
}

// Responsive handling
function handleWindowResize() {
    const quoteElements = document.querySelectorAll('.cloud-quote');
    quoteElements.forEach(quote => {
        const maxX = window.innerWidth - quote.offsetWidth;
        const maxY = window.innerHeight - quote.offsetHeight;
        if (quote.offsetLeft > maxX) {
            quote.style.left = Math.max(0, maxX) + 'px';
        }
        if (quote.offsetTop > maxY) {
            quote.style.top = Math.max(0, maxY) + 'px';
        }
    });
}

// Enhanced admin functions
function loadCategoriesList() {
    const container = document.getElementById('categoriesList');
    container.innerHTML = '';

    for (const [key, category] of Object.entries(categories)) {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'category-item';
        categoryDiv.innerHTML = `
            <div class="category-info">
                <div class="category-name">${category.icon} ${category.name}</div>
                <div class="category-key">${key}</div>
                <div style="font-size: 0.8rem; color: rgba(255,255,255,0.6);">${category.description}</div>
            </div>
            <div class="category-actions">
                <button class="btn-small" onclick="editCategory('${key}')">Sửa</button>
                <button class="btn-small delete" onclick="deleteCategory('${key}')">Xóa</button>
            </div>
        `;
        container.appendChild(categoryDiv);
    }
}

function addNewCategory() {
    const name = document.getElementById('newCategoryName').value.trim();
    const key = document.getElementById('newCategoryKey').value.trim();

    if (!name || !key) {
        alert('Vui lòng điền đầy đủ thông tin!');
        return;
    }

    if (categories[key]) {
        alert('Mã chủ đề đã tồn tại!');
        return;
    }

    const categoryData = {
        name: name,
        description: `Chủ đề ${name}`,
        icon: '📝'
    };

    const success = QuotesDatabase.addCategory(key, categoryData);
    if (success) {
        categories = QuotesDatabase.getCategories();
        quotes = QuotesDatabase.getQuotes();

        // Clear form
        document.getElementById('newCategoryName').value = '';
        document.getElementById('newCategoryKey').value = '';

        updateCategoryButtons();
        updateCategorySelect();
        loadCategoriesList();
        alert('Đã thêm chủ đề mới thành công!');
    } else {
        alert('Lỗi khi thêm chủ đề!');
    }
}

function editCategory(key) {
    const category = categories[key];
    if (!category) return;

    const newName = prompt('Sửa tên chủ đề:', category.name);
    if (newName === null) return;

    const newIcon = prompt('Sửa icon:', category.icon);
    if (newIcon === null) return;

    const newDescription = prompt('Sửa mô tả:', category.description);
    if (newDescription === null) return;

    const updatedCategory = {
        name: newName.trim(),
        icon: newIcon.trim(),
        description: newDescription.trim()
    };

    const success = QuotesDatabase.addCategory(key, updatedCategory);
    if (success) {
        categories = QuotesDatabase.getCategories();
        updateCategoryButtons();
        updateCategorySelect();
        loadCategoriesList();
        alert('Đã cập nhật chủ đề thành công!');
    } else {
        alert('Lỗi khi cập nhật chủ đề!');
    }
}

function deleteCategory(key) {
    const category = categories[key];
    const quoteCount = quotes[key]?.length || 0;

    if (!confirm(`Bạn có chắc muốn xóa chủ đề "${category.name}"?\nSẽ xóa ${quoteCount} quotes trong chủ đề này!`)) return;

    const success = QuotesDatabase.deleteCategory(key);
    if (success) {
        categories = QuotesDatabase.getCategories();
        quotes = QuotesDatabase.getQuotes();

        updateCategoryButtons();
        updateCategorySelect();
        loadCategoriesList();
        loadQuotesList();
        alert('Đã xóa chủ đề thành công!');
    } else {
        alert('Lỗi khi xóa chủ đề!');
    }
}

function updateCategorySelect() {
    // Update add form select
    const addSelect = document.getElementById('newQuoteCategory');
    addSelect.innerHTML = '';

    for (const [key, category] of Object.entries(categories)) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = `${category.icon} ${category.name}`;
        addSelect.appendChild(option);
    }

    // Update filter select
    const filterSelect = document.getElementById('filterCategory');
    filterSelect.innerHTML = '<option value="">Tất cả chủ đề</option>';

    for (const [key, category] of Object.entries(categories)) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = `${category.icon} ${category.name}`;
        filterSelect.appendChild(option);
    }
}

function filterQuotesByCategory() {
    const selectedCategory = document.getElementById('filterCategory').value;
    currentFilter = selectedCategory;
    loadQuotesList();
}

function searchQuotes() {
    const input = document.getElementById('searchQuotes');
    if (!input) return;

    searchTerm = input.value.trim();
    loadQuotesList();
}

function moveQuote(fromCategory, quoteId) {
    const toCategory = document.getElementById(`move_${quoteId}`).value;
    if (!toCategory || fromCategory === toCategory) return;

    const success = QuotesDatabase.moveQuote(fromCategory, toCategory, quoteId);
    if (success) {
        quotes = QuotesDatabase.getQuotes();
        loadQuotesList();
        alert(`Đã di chuyển quote sang chủ đề "${categories[toCategory].name}"!`);
    } else {
        alert('Lỗi khi di chuyển quote!');
    }
}

function highlightSearchTerm(text, term) {
    if (!term) return text;
    const regex = new RegExp(`(${term})`, 'gi');
    return text.replace(regex, '<span class="quote-search-highlight">$1</span>');
}

function loadStatistics() {
    const stats = QuotesDatabase.getStatistics();
    const container = document.getElementById('statsDisplay');

    container.innerHTML = `
        <div class="stats-grid">
            <div class="stat-item">
                <span class="stat-value">${stats.totalCategories}</span>
                <span class="stat-label">Chủ đề</span>
            </div>
            <div class="stat-item">
                <span class="stat-value">${stats.totalQuotes}</span>
                <span class="stat-label">Tổng quotes</span>
            </div>
        </div>
        <div class="stats-grid">
            ${Object.entries(stats.categoryStats).map(([key, stat]) => `
                <div class="stat-item">
                    <span class="stat-value">${stat.count}</span>
                    <span class="stat-label">${stat.icon} ${stat.name}</span>
                </div>
            `).join('')}
        </div>
    `;
}

// Enhanced quote list with search and filter
function loadQuotesList() {
    const container = document.getElementById('quotesList');
    if (!container) return;
    container.innerHTML = '';

    let quotesToShow = {};

    // Apply category filter (always create a deep copy to avoid mutating original data)
    if (currentFilter) {
        quotesToShow[currentFilter] = [...(quotes[currentFilter] || [])];
    } else {
        // Create deep copy of all quotes to avoid mutation
        for (const category in quotes) {
            quotesToShow[category] = [...quotes[category]];
        }
    }

    // Apply search filter
    if (searchTerm) {
        for (const category in quotesToShow) {
            quotesToShow[category] = quotesToShow[category].filter(quote =>
                quote.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
                quote.author.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
    }

    for (const category in quotesToShow) {
        if (quotesToShow[category].length === 0) continue;

        const categoryDiv = document.createElement('div');
        const categoryInfo = categories[category] || { name: category, icon: '📝' };
        categoryDiv.innerHTML = `<h4>${categoryInfo.icon} ${categoryInfo.name} (${quotesToShow[category].length})</h4>`;

        quotesToShow[category].forEach(quote => {
            const quoteDiv = document.createElement('div');
            quoteDiv.className = 'quote-item';

            const displayText = highlightSearchTerm(quote.text, searchTerm);
            const displayAuthor = highlightSearchTerm(quote.author, searchTerm);

            quoteDiv.innerHTML = `
                <div class="quote-text">"${displayText}"</div>
                <div class="quote-author">— ${displayAuthor}</div>
                <div class="quote-item-actions">
                    <button class="btn-small" onclick="editQuote('${category}', '${quote.id}')">Sửa</button>
                    <button class="btn-small delete" onclick="deleteQuote('${category}', '${quote.id}')">Xóa</button>
                </div>
                <div class="quote-item-move">
                    <span>Di chuyển tới:</span>
                    <select id="move_${quote.id}">
                        ${Object.entries(categories).map(([key, cat]) =>
                            key === category ? '' : `<option value="${key}">${cat.icon} ${cat.name}</option>`
                        ).join('')}
                    </select>
                    <button class="btn-small" onclick="moveQuote('${category}', '${quote.id}')">Di chuyển</button>
                </div>
            `;
            categoryDiv.appendChild(quoteDiv);
        });

        container.appendChild(categoryDiv);
    }
}

// Enhanced export function
function exportQuotes() {
    const data = QuotesDatabase.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `quotes-cloud-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
}

// Enhanced import function
function handleFileImport(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const success = QuotesDatabase.importData(e.target.result);
            if (success) {
                database = QuotesDatabase.getDatabase();
                quotes = QuotesDatabase.getQuotes();
                categories = QuotesDatabase.getCategories();
                settings = QuotesDatabase.getSettings();

                updateCategoryButtons();
                updateCategorySelect();
                loadCategoriesList();
                loadQuotesList();
                loadStatistics();
                alert('Đã nhập dữ liệu thành công!');
            } else {
                alert('Lỗi khi nhập dữ liệu!');
            }
        } catch (error) {
            alert('Lỗi: File không đúng định dạng!');
        }
    };
    reader.readAsText(file);

    // Reset input
    e.target.value = '';
}

// Enhanced show tab function
function showTab(tabName) {
    // Hide all tabs and remove active class
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab with active class
    const selectedTab = document.getElementById(tabName + 'Tab');
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Add active class to clicked button or find by tab name
    if (event && event.target) {
        event.target.classList.add('active');
    } else {
        // Find button by tab name and make it active
        const buttons = document.querySelectorAll('.tab-btn');
        buttons.forEach(btn => {
            if (btn.onclick && btn.onclick.toString().includes(`'${tabName}'`)) {
                btn.classList.add('active');
            }
        });
    }

    // Scroll to top of modal body
    const modalBody = document.querySelector('.modal-body');
    if (modalBody) {
        modalBody.scrollTop = 0;
    }

    // Load content based on tab
    if (tabName === 'manage') {
        // Reset search and filter when opening manage tab
        searchTerm = '';
        currentFilter = '';
        const searchInput = document.getElementById('searchQuotes');
        if (searchInput) searchInput.value = '';
        const filterSelect = document.getElementById('filterCategory');
        if (filterSelect) filterSelect.value = '';

        loadCategoriesList();
        loadQuotesList();
        updateCategorySelect();
    } else if (tabName === 'export') {
        loadStatistics();
    } else if (tabName === 'add') {
        updateCategorySelect();
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('adminModal');
    if (event.target === modal) {
        closeAdmin();
    }
}