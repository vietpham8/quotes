// Default database structure with 6 new Vietnamese philosophy categories
const defaultDatabase = {
    categories: {
        inner_strength: { name: "Nội lực & Kỷ luật", description: "Sức mạnh từ bên trong và khả năng tự kiểm soát", icon: "💪" },
        simplicity: { name: "Đơn giản & Minh triết", description: "Sống đơn giản và sáng suốt trong tư duy", icon: "🌸" },
        perseverance: { name: "Kiên định & Đường dài", description: "Kiên trị bền bỉ trên con đường dài", icon: "🗻" },
        strategy: { name: "Tư duy Chiến lược & Đầu tư", description: "Tư duy dài hạn và đầu tư khôn ngoan", icon: "🧭" },
        adaptation: { name: "Chịu đựng & Thích nghi", description: "Khả năng chịu đựng và thích ứng với thay đổi", icon: "🌊" },
        universe: { name: "Vũ trụ & Vô thường", description: "Hiểu biết về vũ trụ và bản chất vô thường", icon: "🌌" }
    },
    quotes: {
        // Nội lực & Kỷ luật - Inner strength and discipline
        inner_strength: [
            { text: "Không có điều gì khó khăn khi ta có đủ kiên nhẫn và quyết tâm.", author: "Bản thân tôi", id: "inner_strength_1", dateAdded: "2025-01-01" },
            { text: "Người quân tử cầu ở mình, kẻ tiểu nhân cầu ở người.", author: "Khổng Tử", id: "inner_strength_2", dateAdded: "2025-01-01" },
            { text: "Đừng chờ đợi cơ hội, hãy tạo ra nó.", author: "George Bernard Shaw", id: "inner_strength_3", dateAdded: "2025-01-01" },
            { text: "Hành động là chìa khóa cơ bản dẫn đến mọi thành công.", author: "Pablo Picasso", id: "inner_strength_4", dateAdded: "2025-01-01" },
            { text: "Bạn có quyền với tâm trí mình, không phải với ngoại cảnh; nhận ra điều đó, bạn sẽ mạnh mẽ.", author: "Marcus Aurelius", id: "inner_strength_5", dateAdded: "2025-09-21" },
            { text: "Không phải chuyện gì xảy ra mới quan trọng, mà là cách bạn phản ứng.", author: "Epictetus", id: "inner_strength_6", dateAdded: "2025-09-21" },
            { text: "Chinh phục người khác là mạnh; tự chinh phục mình mới là hùng mạnh.", author: "Lão Tử", id: "inner_strength_7", dateAdded: "2025-09-21" },
            { text: "Giây phút hiện tại là khoảnh khắc duy nhất ta có; nó là cánh cửa đến mọi khoảnh khắc.", author: "Thích Nhất Hạnh", id: "inner_strength_8", dateAdded: "2025-09-21" },
            { text: "Không ai cứu được ta ngoài chính ta; mỗi người phải tự bước đi con đường của mình.", author: "Đức Phật", id: "inner_strength_9", dateAdded: "2025-09-21" },
            { text: "Đừng mong mọi thứ dễ hơn; hãy mong mình mạnh mẽ hơn.", author: "Jim Rohn", id: "inner_strength_10", dateAdded: "2025-09-21" }
        ],

        // Đơn giản & Minh triết - Simplicity and wisdom
        simplicity: [
            { text: "Cuộc sống đẹp nhất khi ta biết trân trọng những điều giản dị.", author: "Suy nghĩ của tôi", id: "simplicity_1", dateAdded: "2025-01-01" },
            { text: "Hạnh phúc không phải vì ta có nhiều, mà vì ta cần ít.", author: "Lão Tử", id: "simplicity_2", dateAdded: "2025-01-01" },
            { text: "Biết mình chưa biết, đó mới thật là biết.", author: "Khổng Tử", id: "simplicity_3", dateAdded: "2025-01-01" },
            { text: "Khôn ngoan không phải là biết nhiều, mà là biết áp dụng đúng lúc.", author: "Aristotle", id: "simplicity_4", dateAdded: "2025-01-01" },
            { text: "Sự hoàn hảo đạt được không phải khi không còn gì để thêm, mà khi không còn gì để bớt.", author: "Antoine de Saint-Exupéry", id: "simplicity_5", dateAdded: "2025-09-21" },
            { text: "Đời sống bị phung phí bởi chi tiết; hãy đơn giản, đơn giản, đơn giản.", author: "Henry David Thoreau", id: "simplicity_6", dateAdded: "2025-09-21" },
            { text: "Theo đuổi tri thức: mỗi ngày thêm một điều; theo đuổi Đạo: mỗi ngày bớt một điều.", author: "Lão Tử", id: "simplicity_7", dateAdded: "2025-09-21" },
            { text: "Nếu có thêm thời gian, tôi đã viết một bức thư ngắn hơn.", author: "Blaise Pascal", id: "simplicity_8", dateAdded: "2025-09-21" },
            { text: "Điều quan trọng nhất là giữ điều quan trọng nhất… luôn là điều quan trọng nhất.", author: "Stephen R. Covey", id: "simplicity_9", dateAdded: "2025-09-21" },
            { text: "Rõ ràng là tử tế.", author: "Brené Brown", id: "simplicity_10", dateAdded: "2025-09-21" }
        ],

        // Kiên định & Đường dài - Perseverance and long path
        perseverance: [
            { text: "Thất bại là mẹ của thành công.", author: "Ngạn ngữ Việt Nam", id: "perseverance_1", dateAdded: "2025-01-01" },
            { text: "Ước mơ lớn và dám thất bại.", author: "Norman Vaughan", id: "perseverance_2", dateAdded: "2025-01-01" },
            { text: "Không có thang máy đến thành công, bạn phải đi cầu thang.", author: "Zig Ziglar", id: "perseverance_3", dateAdded: "2025-01-01" },
            { text: "Tam nhân hành, tất hữu ngã sư.", author: "Khổng Tử", id: "perseverance_4", dateAdded: "2025-01-01" },
            { text: "Khoản tiền lớn không nằm ở mua hay bán, mà ở chờ đợi.", author: "Charlie Munger", id: "perseverance_5", dateAdded: "2025-09-21" },
            { text: "Hãy sợ hãi khi người khác tham lam và tham lam khi người khác sợ hãi.", author: "Warren Buffett", id: "perseverance_6", dateAdded: "2025-09-21" },
            { text: "Bạn không vươn lên mức mục tiêu; bạn rơi xuống mức hệ thống.", author: "James Clear", id: "perseverance_7", dateAdded: "2025-09-21" },
            { text: "Kiên định ở tầm nhìn, linh hoạt ở chi tiết.", author: "Jeff Bezos", id: "perseverance_8", dateAdded: "2025-09-21" },
            { text: "Thời điểm tốt nhất để trồng cây là 20 năm trước; thời điểm tốt thứ hai là bây giờ.", author: "Ngạn ngữ Trung Hoa", id: "perseverance_9", dateAdded: "2025-09-21" },
            { text: "Ở lại thị trường lâu quan trọng hơn đoán đúng thời điểm.", author: "Ngạn ngữ đầu tư", id: "perseverance_10", dateAdded: "2025-09-21" }
        ],

        // Tư duy Chiến lược & Đầu tư - Strategic thinking and investment
        strategy: [
            { text: "Thành công không đo bằng tiền bạc, mà bằng số người ta có thể giúp đỡ.", author: "Triết lý cá nhân", id: "strategy_1", dateAdded: "2025-01-01" },
            { text: "Học mà không tư duy thì vô ích, tư duy mà không học thì nguy hiểm.", author: "Khổng Tử", id: "strategy_2", dateAdded: "2025-01-01" },
            { text: "Cách duy nhất để làm được việc tuyệt vời là yêu thích việc mình làm.", author: "Steve Jobs", id: "strategy_3", dateAdded: "2025-01-01" },
            { text: "Tình yêu không phải là nhìn nhau, mà là cùng nhìn về một hướng.", author: "Antoine de Saint-Exupéry", id: "strategy_4", dateAdded: "2025-01-01" },
            { text: "Bạn không thể dự đoán; nhưng bạn có thể chuẩn bị.", author: "Howard Marks", id: "strategy_5", dateAdded: "2025-09-21" },
            { text: "Nhà đầu tư thông minh là người thực tế: bán cho kẻ lạc quan, mua từ kẻ bi quan.", author: "Benjamin Graham", id: "strategy_6", dateAdded: "2025-09-21" },
            { text: "Quy tắc số 1: Đừng để mất tiền. Quy tắc số 2: Đừng quên quy tắc số 1.", author: "Warren Buffett", id: "strategy_7", dateAdded: "2025-09-21" },
            { text: "Cạnh tranh là dành cho kẻ thua cuộc.", author: "Peter Thiel", id: "strategy_8", dateAdded: "2025-09-21" },
            { text: "Hãy chơi trò chơi đường dài với những người đường dài.", author: "Naval Ravikant", id: "strategy_9", dateAdded: "2025-09-21" },
            { text: "Bản đồ không phải là lãnh thổ.", author: "Alfred Korzybski", id: "strategy_10", dateAdded: "2025-09-21" }
        ],

        // Chịu đựng & Thích nghi - Endurance and adaptation
        adaptation: [
            { text: "Cuộc sống không phải là chờ đợi cơn bão qua đi, mà là học cách nhảy múa dưới mưa.", author: "Vivian Greene", id: "adaptation_1", dateAdded: "2025-01-01" },
            { text: "Điều duy nhất không đổi trên đời là sự thay đổi.", author: "Heraclitus", id: "adaptation_2", dateAdded: "2025-01-01" },
            { text: "Yêu không phải là tìm người hoàn hảo, mà là thấy người không hoàn hảo một cách hoàn hảo.", author: "Sam Keen", id: "adaptation_3", dateAdded: "2025-01-01" },
            { text: "Yêu là cho đi mà không đòi hỏi, là hiểu mà không phán xét.", author: "Khalil Gibran", id: "adaptation_4", dateAdded: "2025-01-01" },
            { text: "Trở ngại cho hành động lại thúc đẩy hành động; cái cản đường chính là con đường.", author: "Marcus Aurelius", id: "adaptation_5", dateAdded: "2025-09-21" },
            { text: "Điều gì không giết ta sẽ làm ta mạnh hơn.", author: "Friedrich Nietzsche", id: "adaptation_6", dateAdded: "2025-09-21" },
            { text: "Tất cả có thể bị lấy đi, trừ một điều: tự do cuối cùng—chọn thái độ của ta trước hoàn cảnh.", author: "Viktor E. Frankl", id: "adaptation_7", dateAdded: "2025-09-21" },
            { text: "Gió thổi tắt ngọn nến, nhưng thổi bùng ngọn lửa.", author: "Nassim N. Taleb", id: "adaptation_8", dateAdded: "2025-09-21" },
            { text: "Ngã bảy lần, đứng dậy tám lần.", author: "Tục ngữ Nhật Bản", id: "adaptation_9", dateAdded: "2025-09-21" },
            { text: "Ta đau khổ nhiều hơn trong tưởng tượng so với thực tế.", author: "Seneca", id: "adaptation_10", dateAdded: "2025-09-21" }
        ],

        // Vũ trụ & Vô thường - Universe and impermanence
        universe: [
            { text: "Hạnh phúc không phải là đích đến, mà là cách ta đi trên con đường cuộc sống.", author: "Bản thân tôi", id: "universe_1", dateAdded: "2025-01-01" },
            { text: "Mỗi ngày là một trang giấy trắng, hãy viết lên đó những điều tốt đẹp nhất.", author: "Suy nghĩ của tôi", id: "universe_2", dateAdded: "2025-01-01" },
            { text: "Thời gian lành mạnh nhất là khi ta không để ý đến nó.", author: "Epicurus", id: "universe_3", dateAdded: "2025-01-01" },
            { text: "Tình yêu làm cho thời gian trôi nhanh, thời gian làm cho tình yêu trôi đi.", author: "Ngạn ngữ Pháp", id: "universe_4", dateAdded: "2025-01-01" },
            { text: "Có bạn từ phương xa đến, há chẳng vui sao?", author: "Khổng Tử", id: "universe_5", dateAdded: "2025-01-01" },
            { text: "Tình yêu thật sự bắt đầu khi không mong đợi gì đền đáp.", author: "Antoine de Saint-Exupéry", id: "universe_6", dateAdded: "2025-01-01" },
            { text: "Hãy chiêm ngưỡng vẻ đẹp của đời sống; ngắm các vì sao, và thấy mình đang chạy cùng chúng.", author: "Marcus Aurelius", id: "universe_7", dateAdded: "2025-09-21" },
            { text: "Mọi pháp hữu vi đều vô thường.", author: "Đức Phật", id: "universe_8", dateAdded: "2025-09-21" },
            { text: "Nhờ vô thường, mọi thứ đều có thể.", author: "Thích Nhất Hạnh", id: "universe_9", dateAdded: "2025-09-21" },
            { text: "Chúng ta được tạo nên từ chất liệu của các vì sao.", author: "Carl Sagan", id: "universe_10", dateAdded: "2025-09-21" },
            { text: "Hôm qua tôi khôn ngoan nên muốn đổi thay thế giới; hôm nay tôi thông tuệ nên đang đổi thay chính mình.", author: "Rumi", id: "universe_11", dateAdded: "2025-09-21" },
            { text: "Rồi điều này cũng sẽ qua.", author: "Tục ngữ Ba Tư", id: "universe_12", dateAdded: "2025-09-21" }
        ]
    }
};

// Enhanced Database Storage Management
class QuotesDatabase {
    static STORAGE_KEY = 'quotes_cloud_database';
    static SETTINGS_KEY = 'quotes_cloud_settings';

    static getDatabase() {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEY);
            if (stored) {
                const data = JSON.parse(stored);
                return this.mergeWithDefaults(data);
            }
        } catch (error) {
            console.error('Error loading database from storage:', error);
        }
        return JSON.parse(JSON.stringify(defaultDatabase));
    }

    static getQuotes() {
        const db = this.getDatabase();
        return db.quotes || {};
    }

    static getCategories() {
        const db = this.getDatabase();
        return db.categories || {};
    }

    static saveDatabase(database) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(database));
            return true;
        } catch (error) {
            console.error('Error saving quotes to storage:', error);
            return false;
        }
    }

    static getSettings() {
        try {
            const stored = localStorage.getItem(this.SETTINGS_KEY);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (error) {
            console.error('Error loading settings:', error);
        }
        return {
            animationSpeed: 5000,      // Tăng từ 2s lên 5s - chậm hơn
            quoteLifetime: 15000,      // Tăng từ 10s lên 15s - sống lâu hơn
            maxQuotesOnScreen: 8,      // Giới hạn tối đa 8 quotes cùng lúc
            driftSpeed: 30000,         // Drift animation 30s
            autoSave: true
        };
    }

    static saveSettings(settings) {
        try {
            localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(settings));
            return true;
        } catch (error) {
            console.error('Error saving settings:', error);
            return false;
        }
    }

    static addCategory(key, categoryData) {
        const db = this.getDatabase();
        db.categories[key] = categoryData;
        if (!db.quotes[key]) {
            db.quotes[key] = [];
        }
        return this.saveDatabase(db);
    }

    static deleteCategory(key) {
        const db = this.getDatabase();
        delete db.categories[key];
        delete db.quotes[key];
        return this.saveDatabase(db);
    }

    static addQuote(categoryKey, quote) {
        const db = this.getDatabase();
        if (!db.quotes[categoryKey]) {
            db.quotes[categoryKey] = [];
        }
        quote.dateAdded = new Date().toISOString().split('T')[0];
        quote.id = `${categoryKey}_${Date.now()}`;
        db.quotes[categoryKey].push(quote);
        return this.saveDatabase(db);
    }

    static updateQuote(categoryKey, quoteId, updatedQuote) {
        const db = this.getDatabase();
        const quoteIndex = db.quotes[categoryKey]?.findIndex(q => q.id === quoteId);
        if (quoteIndex !== -1) {
            db.quotes[categoryKey][quoteIndex] = { ...db.quotes[categoryKey][quoteIndex], ...updatedQuote };
            return this.saveDatabase(db);
        }
        return false;
    }

    static deleteQuote(categoryKey, quoteId) {
        const db = this.getDatabase();
        if (db.quotes[categoryKey]) {
            db.quotes[categoryKey] = db.quotes[categoryKey].filter(q => q.id !== quoteId);
            return this.saveDatabase(db);
        }
        return false;
    }

    static moveQuote(fromCategory, toCategory, quoteId) {
        const db = this.getDatabase();
        const quote = db.quotes[fromCategory]?.find(q => q.id === quoteId);
        if (quote) {
            // Remove from source
            db.quotes[fromCategory] = db.quotes[fromCategory].filter(q => q.id !== quoteId);
            // Add to destination
            if (!db.quotes[toCategory]) {
                db.quotes[toCategory] = [];
            }
            quote.id = `${toCategory}_${Date.now()}`; // Generate new ID
            db.quotes[toCategory].push(quote);
            return this.saveDatabase(db);
        }
        return false;
    }

    static getStatistics() {
        const db = this.getDatabase();
        const stats = {
            totalCategories: Object.keys(db.categories).length,
            totalQuotes: 0,
            categoryStats: {}
        };

        for (const [key, quotes] of Object.entries(db.quotes)) {
            const count = quotes.length;
            stats.totalQuotes += count;
            stats.categoryStats[key] = {
                name: db.categories[key]?.name || key,
                count: count,
                icon: db.categories[key]?.icon || '📝'
            };
        }

        return stats;
    }

    static mergeWithDefaults(storedData) {
        const merged = JSON.parse(JSON.stringify(defaultDatabase));

        if (storedData.categories) {
            merged.categories = { ...merged.categories, ...storedData.categories };
        }

        if (storedData.quotes) {
            for (const category in storedData.quotes) {
                if (merged.quotes[category]) {
                    merged.quotes[category] = [...merged.quotes[category], ...storedData.quotes[category]];
                } else {
                    merged.quotes[category] = storedData.quotes[category];
                }
            }
        }

        return merged;
    }

    static exportData() {
        const data = {
            database: this.getDatabase(),
            settings: this.getSettings(),
            exportDate: new Date().toISOString(),
            version: '2.0'
        };
        return JSON.stringify(data, null, 2);
    }

    static importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);

            if (data.database) {
                this.saveDatabase(data.database);
            } else if (data.quotes) {
                // Legacy format support
                const db = this.getDatabase();
                db.quotes = data.quotes;
                this.saveDatabase(db);
            }

            if (data.settings) {
                this.saveSettings(data.settings);
            }

            return true;
        } catch (error) {
            console.error('Error importing data:', error);
            return false;
        }
    }

    static resetToDefault() {
        try {
            localStorage.removeItem(this.STORAGE_KEY);
            localStorage.removeItem(this.SETTINGS_KEY);
            return true;
        } catch (error) {
            console.error('Error resetting data:', error);
            return false;
        }
    }
}