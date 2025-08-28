# ExpenseTracker - Modern Personal Finance Management

A modern, professional expense tracking web application built with Next.js 14, TypeScript, and Tailwind CSS. Track your personal expenses with intuitive visualizations and comprehensive analytics.

## 🚀 Features

### Core Functionality
- **Add Expenses**: Easy-to-use form with validation for adding new expenses
- **View & Manage**: Clean, organized list of all expenses with search and filter capabilities
- **Edit & Delete**: Full CRUD operations for managing existing expenses
- **Categories**: Pre-defined categories (Food, Transportation, Entertainment, Shopping, Bills, Other)
- **Date Management**: Date picker for selecting expense dates

### Analytics & Insights
- **Dashboard**: Comprehensive overview with key metrics and statistics
- **Visual Charts**: Interactive bar charts for monthly trends and pie charts for category breakdown
- **Summary Cards**: Quick stats for total expenses, monthly spending, and top categories
- **Recent Expenses**: Quick view of your latest transactions

### Data Management
- **Local Storage**: Persistent data storage using browser localStorage
- **CSV Export**: Export your expenses to CSV format for external analysis
- **Sample Data**: Automatically loads sample data for new users to explore features

### User Experience
- **Responsive Design**: Fully responsive interface that works on desktop and mobile
- **Professional UI**: Clean, modern design with intuitive navigation
- **Loading States**: Smooth loading indicators for better user experience
- **Form Validation**: Real-time validation with helpful error messages
- **Search & Filter**: Powerful filtering by category, date range, and search terms

## 🛠️ Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS for modern, responsive design
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React for beautiful icons
- **Date Handling**: date-fns for robust date operations
- **State Management**: React hooks (useState, useEffect) with custom hooks

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js 18+ installed on your machine
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd expense-tracker-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application running.

## 📱 How to Use

### Getting Started
1. **Dashboard**: View your expense overview, charts, and key metrics
2. **Add Expense**: Use the navigation to add new expenses with amount, category, description, and date
3. **View Expenses**: Browse all your expenses with powerful search and filtering options
4. **Sample Data**: The app automatically loads sample data on first visit to help you explore features

### Key Actions
- **Add New Expense**: Click "Add Expense" in navigation or use the form on the Add page
- **Edit Expense**: Click the edit icon (pencil) next to any expense in the list
- **Delete Expense**: Click the delete icon (trash) next to any expense (with confirmation)
- **Filter Expenses**: Use the search bar and filters to find specific expenses
- **Export Data**: Click "Export CSV" button on the dashboard to download your data

### Categories
- **Food**: Restaurants, groceries, coffee, etc.
- **Transportation**: Gas, public transport, ride-sharing, etc.
- **Entertainment**: Movies, concerts, games, subscriptions, etc.
- **Shopping**: Clothing, electronics, personal items, etc.
- **Bills**: Utilities, rent, insurance, etc.
- **Other**: Miscellaneous expenses

## 📊 Features in Detail

### Dashboard Analytics
- **Total Expenses**: Lifetime spending across all categories
- **Monthly Expenses**: Current month's spending
- **Top Category**: Your highest spending category
- **Average per Month**: Historical monthly average
- **Monthly Trend Chart**: Bar chart showing spending patterns over time
- **Category Breakdown**: Pie chart showing spending distribution by category
- **Recent Expenses**: Quick view of your latest 5 transactions

### Advanced Filtering
- **Search**: Find expenses by description or category
- **Date Range**: Filter expenses between specific dates
- **Category Filter**: View expenses from specific categories only
- **Clear Filters**: Reset all filters with one click

### Data Export
- Export all your expenses to CSV format
- Includes all fields: Date, Amount, Category, Description
- File named with current date for easy organization
- Compatible with Excel, Google Sheets, and other spreadsheet applications

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📝 Data Storage

This application uses browser localStorage for data persistence. This means:
- **Data stays local**: All your expense data remains on your device
- **No server required**: Works completely offline
- **Privacy first**: No data is sent to external servers
- **Browser dependent**: Data is tied to the specific browser and device

To backup your data:
1. Use the "Export CSV" feature regularly
2. Consider copying the exported files to cloud storage
3. Data will persist across browser sessions but may be lost if browser data is cleared

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**