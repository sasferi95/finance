# Finance Manager - Full Stack SPA

A modern Angular 19 + .NET 8 Single Page Application for personal finance tracking and goal planning.

## 🎯 Features

### Core Functionality
- **Income Management** - Add and track monthly/recurring income
- **Spending Tracker** - Categorize expenses with recurring spend patterns
- **Savings Pockets** - Allocate funds to different savings goals
- **Financial Goals** - Set targets with estimated fulfillment dates
- **Dashboard** - Real-time financial overview

### Technical Highlights
- ✅ Full-stack CRUD operations
- ✅ Reactive Forms with validation
- ✅ 39 passing unit tests
- ✅ Material Design UI
- ✅ EF Core with SQL Server
- ✅ RESTful API with minimal APIs
- ✅ CORS configured
- ✅ Lazy-loaded routes

## 📁 Project Structure

```
FinanceManager/
├── src/
│   ├── FinanceManager.Api/           # .NET 8 REST API
│   │   ├── Endpoints/                # Minimal API endpoints
│   │   ├── Dtos/                     # Data Transfer Objects
│   │   ├── Program.cs                # Configuration & setup
│   │   └── appsettings.json          # Database connection
│   └── FinanceManager.Data/          # EF Core DbContext
│       ├── Entities/                 # Domain models
│       ├── FinanceManagerDbContext.cs
│       └── Migrations/               # Database migrations
│
└── frontend/                         # Angular 19 SPA
    └── src/app/
        ├── pages/                    # Feature components
        │   ├── dashboard/
        │   ├── income/
        │   ├── spending/
        │   ├── pockets/
        │   └── goals/
        ├── services/                 # API services with tests
        ├── models/                   # TypeScript interfaces
        ├── shared/                   # Layout component
        └── app.routes.ts             # Routing config
```

## 🚀 Getting Started

### Prerequisites
- .NET 8 SDK
- Node.js 18+
- SQL Server (LocalDB or full)
- Angular CLI 19

### Backend Setup

```powershell
cd src/FinanceManager.Api
dotnet build
dotnet run
```

API runs on: `https://localhost:5001`
Swagger UI: `https://localhost:5001/swagger`

### Frontend Setup

```powershell
cd frontend
npm install
ng serve
```

App runs on: `http://localhost:4200`

## 🗂️ Domain Models

### Income
- Amount, Description
- Recurring (monthly) support
- Start/End dates

### Spending
- Amount, Description, Category
- Recurring with frequency (daily, weekly, bi-weekly, monthly)
- Date tracking

### Pocket
- Name, Description
- Current & Target Balance
- Color indicator

### Goal
- Description, Target Amount
- Associated with a Pocket
- Estimated Fulfillment Date
- Completion tracking

### SavingsAllocation
- Monthly allocation per Pocket
- Flexible activation

## 🧪 Testing

### Run All Tests
```powershell
cd frontend
npm test -- --no-watch --browsers=ChromeHeadless
```

**Test Coverage:**
- ✅ Income Service (6 tests)
- ✅ Income Component (10 tests)
- ✅ Pocket Service (5 tests)
- ✅ Pockets Component (6 tests)
- ✅ Goal Service (4 tests)
- ✅ Goals Component (4 tests)
- ✅ App Component (2 tests)
- ✅ Additional tests (2)

**Total: 39 passing tests**

## 🔌 API Endpoints

### Income
- `GET /api/incomes` - Get all incomes
- `GET /api/incomes/{id}` - Get income by ID
- `POST /api/incomes` - Create income
- `PUT /api/incomes/{id}` - Update income
- `DELETE /api/incomes/{id}` - Delete income
- `GET /api/incomes/monthly-total/calculate` - Calculate monthly totals

### Spending
- `GET /api/spendings` - Get all spendings
- `GET /api/spendings/{id}` - Get spending by ID
- `POST /api/spendings` - Create spending
- `PUT /api/spendings/{id}` - Update spending
- `DELETE /api/spendings/{id}` - Delete spending
- `GET /api/spendings/monthly-total/calculate` - Calculate monthly totals

### Pockets
- `GET /api/pockets` - Get all pockets
- `GET /api/pockets/{id}` - Get pocket by ID
- `POST /api/pockets` - Create pocket
- `PUT /api/pockets/{id}` - Update pocket
- `DELETE /api/pockets/{id}` - Delete pocket

### Goals
- `GET /api/goals` - Get all goals
- `GET /api/goals/{id}` - Get goal by ID
- `GET /api/goals/pocket/{pocketId}` - Get goals by pocket
- `POST /api/goals` - Create goal
- `PUT /api/goals/{id}` - Update goal
- `DELETE /api/goals/{id}` - Delete goal

## 🎨 UI Components

### Dashboard
- Real-time financial overview
- Monthly income/spending summary
- Pocket progress tracking
- Visual balance indicator

### Income Management
- Add/Edit/Delete income entries
- Recurring income support
- Data table view

### Spending Management
- Categorized expense tracking
- Recurring expense patterns
- Category filtering
- Frequency control (daily, weekly, monthly, etc)

### Savings Pockets
- Color-coded pockets
- Progress bars for targets
- Visual goal representation

### Financial Goals
- Goal creation and tracking
- Automatic completion detection
- Estimated fulfillment dates
- Progress visualization

## 📦 Dependencies

### Backend
- Entity Framework Core 8.0.1
- SQL Server
- Swagger/OpenAPI

### Frontend
- Angular 19
- Angular Material
- Reactive Forms
- TypeScript
- SCSS

## 🔐 Security & Performance

- ✅ Input validation on all forms
- ✅ CORS configured for localhost
- ✅ Lazy-loaded routes for better performance
- ✅ Reactive error handling
- ✅ Type-safe API integration

## 📝 Learning Outcomes

This project demonstrates:
- **Angular 19** - Standalone components, routing, forms, Material Design
- **Modern .NET** - Minimal APIs, EF Core, async/await patterns
- **Full-Stack Development** - API integration, CRUD operations
- **Unit Testing** - Jasmine/Karma, HttpTestingController
- **Database Design** - Relationships, constraints, migrations
- **Responsive UI** - Material Design, CSS Grid/Flexbox

## 🚧 Future Enhancements

- [ ] Budget analytics and charts
- [ ] Recurring transaction automation
- [ ] Expense forecasting
- [ ] Multiple user accounts
- [ ] Data export (PDF/CSV)
- [ ] Advanced filtering and search
- [ ] Goal notifications
- [ ] Mobile-responsive improvements

## 📄 License

MIT

## 👤 Author

Created as a learning project for Angular and .NET mastery.
