# Amazon Clone - Frontend Project

A fully functional Amazon-like e-commerce website built with **HTML, CSS, and Vanilla JavaScript**. Features product filtering, search, and shopping cart functionality.

## 📁 Project Structure

```
amazon clone/
├── index.html      # Main HTML file
├── styles.css      # Styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## ✨ Features

### 1. **Header & Navigation**
   - Amazon-style header with logo and search bar
   - Category navigation (All, Electronics, Clothing, Books, Home & Kitchen)
   - Shopping cart icon with item counter
   - Account and login options (UI element)

### 2. **Product Filtering**
   - **Search**: Search products by name in real-time
   - **Category**: Filter by product category
   - **Price Range**: Slider to filter by price (0-$1000)
   - **Rating**: Filter by star ratings (3+, 4+, 5 stars)
   - **Clear Filters**: Reset all filters with one click

### 3. **Product Display**
   - Responsive grid layout (4 columns on desktop, 2 on mobile)
   - 20 sample products across 4 categories
   - Product name, emoji icon, price, and rating
   - Add to cart button with status indicator

### 4. **Shopping Cart**
   - Add/remove products from cart
   - Adjust quantity with +/- buttons
   - Cart persists using browser LocalStorage
   - Cart summary with subtotal, tax (10%), and total
   - Professional cart modal popup

### 5. **Responsive Design**
   - Desktop (1500px+ width)
   - Tablet (768px - 1500px)
   - Mobile (< 768px)

## 🚀 How to Use

### Option 1: Open in Browser
1. Simply double-click `index.html` to open in your default browser
2. Or right-click → Open with → Choose your browser

### Option 2: Use VS Code Live Server
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html` → "Open with Live Server"
3. Browser will automatically open at `http://localhost:5500`

## 📋 Sample Products

The project comes with **20 pre-loaded products** in 4 categories:

- **Electronics** (5 products): Headphones, cables, chargers, webcams, keyboards
- **Clothing** (5 products): T-shirts, shoes, hoodies, jeans, socks
- **Books** (5 products): Literature and tech books
- **Home & Kitchen** (5 products): Cookware, lamps, towels, coffee makers

## 🛒 Shopping Cart Features

- **Persistent Cart**: Cart data is saved to browser LocalStorage
- **Add/Remove Items**: Full cart management
- **Quantity Control**: Adjust item quantities with + and - buttons
- **Auto-Calculate**: Automatic subtotal, tax, and total calculation
- **Cart Counter**: Badge on cart icon shows number of items

## 🎨 Color Scheme

- **Primary Orange**: #ff9900 (Amazon brand color)
- **Dark Background**: #131921 (Header)
- **White Cards**: Product and filter backgrounds
- **Price Red**: #b12704 (Amazon price color)

## 💾 Local Storage

Cart data is automatically saved to your browser's LocalStorage. This means:
- Your cart persists even after closing the browser
- Data is stored locally (not on any server)
- You can clear it by clearing browser storage

## 🔧 Customization

### Add More Products
Edit `script.js` and add to the `products` array:
```javascript
{ 
    id: 21, 
    name: "Your Product Name", 
    price: 99.99, 
    category: "electronics", 
    rating: 5, 
    emoji: "📱" 
}
```

### Change Colors
Edit `styles.css` and modify:
- `#ff9900` - Primary orange color
- `#131921` - Header background
- `#b12704` - Price color

### Modify Product Categories
In `styles.css` `.nav-item` section and `script.js` filter logic.

## 📱 Browser Compatibility

Works on all modern browsers:
- Chrome ✓
- Firefox ✓
- Safari ✓
- Edge ✓

## 🎯 Future Enhancements

If you want to expand this project, consider adding:
- Backend server (Node.js/Express, Python/Flask)
- Real database (MongoDB, PostgreSQL)
- User authentication & accounts
- Payment processing (Stripe/PayPal)
- Order history
- Product reviews & ratings
- Wishlist feature
- Admin dashboard

## 📝 Notes

- No external dependencies required (uses only vanilla JavaScript)
- FontAwesome icons are loaded from CDN
- All product data is loaded from JavaScript arrays (frontend only)
- Cart data uses browser LocalStorage

## 👨‍💻 Author

Amazon Clone - Educational Project

---

Enjoy your Amazon clone! Happy coding! 🚀
