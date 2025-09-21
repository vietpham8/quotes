# ☁️ Quotes trong Đám Mây

> 🌐 **Live Demo**: [https://quotescloud.netlify.app](https://quotescloud.netlify.app)

Một ứng dụng web đẹp mắt hiển thị những câu nói hay triết học trôi nổi như đám mây trên màn hình. Chữ "Quotes" nằm trong một đám mây thật sự với hiệu ứng animation sống động.

## ✨ Tính năng

### 🎨 Giao diện
- **Chữ "Quotes" nằm trong đám mây 3D** với hiệu ứng floating và glow
- **Quotes trôi nổi** như đám mây thật với animation tự nhiên
- **Floating controls** trong mini-clouds với hover effects
- **Vietnamese font optimization** cho hiển thị tiếng Việt đẹp
- **Responsive design** cho mọi thiết bị

### 📚 Nội dung
6 chủ đề triết học Việt Nam với **62 quotes chất lượng cao**:

- 💪 **Nội lực & Kỷ luật** - Marcus Aurelius, Epictetus, Đức Phật
- 🌸 **Đơn giản & Minh triết** - Lão Tử, Antoine de Saint-Exupéry
- 🗻 **Kiên định & Đường dài** - Warren Buffett, Charlie Munger, James Clear
- 🧭 **Tư duy Chiến lược & Đầu tư** - Peter Thiel, Naval Ravikant
- 🌊 **Chịu đựng & Thích nghi** - Viktor Frankl, Nassim Taleb
- 🌌 **Vũ trụ & Vô thường** - Carl Sagan, Rumi, Thích Nhất Hạnh

### 🛠️ Quản lý
- **CRUD hoàn chỉnh** cho quotes và categories
- **Tìm kiếm real-time** theo nội dung và tác giả
- **Lọc theo chủ đề** với dropdown
- **Import/Export** dữ liệu JSON
- **Backup & Restore** với bảo mật 2 lớp
- **Statistics dashboard** với thống kê chi tiết

### 🔒 Bảo mật
- **Xác nhận mã ngẫu nhiên** cho chức năng "Dọn màn hình"
- **Double confirmation** cho reset database
- **Text verification** để tránh thao tác nhầm

## 🚀 Cài đặt

### Cách 1: Clone từ GitHub
```bash
git clone https://github.com/vietpham8/quotes.git
cd quotes
python -m http.server 8080
```

### Cách 2: Download ZIP
1. Download ZIP từ [GitHub releases](https://github.com/vietpham8/quotes/releases)
2. Giải nén và mở `index.html` trong browser

### Cách 3: Truy cập trực tiếp
🌐 **Live Demo**: [https://quotescloud.netlify.app](https://quotescloud.netlify.app)

### Deploy trên Netlify
1. Fork repository này
2. Connect với Netlify
3. Deploy tự động - không cần build process!

## 📖 Sử dụng

### Xem quotes
- Mở trang web và thưởng thức quotes trôi nổi
- Hover vào cloud controls để điều khiển
- Chọn chủ đề hoặc xem tất cả

### Quản lý nội dung
1. Click **⚙️ Điều khiển** → **🛠️ Quản lý**
2. **Thêm Quote**: Tab "Thêm Quote"
3. **Quản lý**: Tìm kiếm, sửa, xóa, di chuyển quotes
4. **Xuất/Nhập**: Backup dữ liệu, thống kê

### Tùy chỉnh
- Sửa `js/quotes-data.js` để thêm quotes mặc định
- Chỉnh `css/style.css` cho giao diện
- Cấu hình animation speed trong settings

## 🏗️ Kiến trúc

```
quotes-cloud/
├── index.html          # Entry point
├── css/
│   └── style.css       # Styles + animations
├── js/
│   ├── app.js          # Main application logic
│   └── quotes-data.js  # Database + default data
├── LICENSE             # MIT License
└── README.md           # Documentation
```

### Tech Stack
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Storage**: LocalStorage API
- **Fonts**: Google Fonts (Nunito, Inter)
- **Animation**: Pure CSS keyframes
- **No dependencies**: Works offline!

## 🤝 Đóng góp

Contributions are welcome! Please feel free to submit a Pull Request.

### Development
1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Testing
```bash
# Install Puppeteer for testing (optional)
npm install puppeteer

# Run tests
node test-search-final.js
node test-cloud-header.js
```

## 📊 Stats

- **62 quotes** từ 20+ tác giả nổi tiếng
- **6 categories** triết học Việt Nam
- **Pure JavaScript** - no frameworks
- **< 500KB** total size
- **Mobile responsive**

## 📝 License

MIT License - see [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Alan Pham**
- Email: vietpham8@outlook.com
- GitHub: [@vietpham8](https://github.com/vietpham8)
- Website: [https://quotescloud.netlify.app](https://quotescloud.netlify.app)

## 🙏 Credits

- Quotes from various philosophers and thinkers
- Vietnamese philosophy categorization
- Google Fonts for typography
- Netlify for hosting

---

⭐ **Star this repo if you find it useful!**

Made with ❤️ in Vietnam 🇻🇳