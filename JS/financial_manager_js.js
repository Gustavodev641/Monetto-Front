// ============================================
// GERENCIAMENTO DE ESTADO
// ============================================
const AppState = {
    currentUser: null,
    currentPage: 'dashboard',
    accounts: [],
    categories: [],
    transactions: [],
    charts: {}
};

// ============================================
// DADOS DE EXEMPLO
// ============================================
function initializeSampleData() {
    // Categorias padrão
    AppState.categories = [
        { id: 1, name: 'Salário', type: 'income', color: '#10b981' },
        { id: 2, name: 'Freelance', type: 'income', color: '#14b8a6' },
        { id: 3, name: 'Alimentação', type: 'expense', color: '#ef4444' },
        { id: 4, name: 'Transporte', type: 'expense', color: '#f59e0b' },
        { id: 5, name: 'Moradia', type: 'expense', color: '#8b5cf6' },
        { id: 6, name: 'Lazer', type: 'expense', color: '#ec4899' },
        { id: 7, name: 'Saúde', type: 'expense', color: '#06b6d4' },
        { id: 8, name: 'Educação', type: 'expense', color: '#3b82f6' }
    ];

    // Contas padrão
    AppState.accounts = [
        { id: 1, name: 'Nubank', type: 'checking', initialBalance: 5000, currentBalance: 4850.50 },
        { id: 2, name: 'Carteira', type: 'cash', initialBalance: 500, currentBalance: 320.00 },
        { id: 3, name: 'Poupança', type: 'savings', initialBalance: 10000, currentBalance: 10500.00 }
    ];

    // Transações de exemplo
    const today = new Date();
    AppState.transactions = [
        {
            id: 1,
            type: 'income',
            amount: 5000,
            description: 'Salário Mensal',
            categoryId: 1,
            accountId: 1,
            date: new Date(today.getFullYear(), today.getMonth(), 5).toISOString()
        },
        {
            id: 2,
            type: 'expense',
            amount: 850,
            description: 'Aluguel',
            categoryId: 5,
            accountId: 1,
            date: new Date(today.getFullYear(), today.getMonth(), 10).toISOString()
        },
        {
            id: 3,
            type: 'expense',
            amount: 230.50,
            description: 'Compras no Supermercado',
            categoryId: 3,
            accountId: 1,
            date: new Date(today.getFullYear(), today.getMonth(), 12).toISOString()
        },
        {
            id: 4,
            type: 'expense',
            amount: 120,
            description: 'Uber e Transporte',
            categoryId: 4,
            accountId: 2,
            date: new Date(today.getFullYear(), today.getMonth(), 13).toISOString()
        },
        {
            id: 5,
            type: 'income',
            amount: 1500,
            description: 'Projeto Freelance',
            categoryId: 2,
            accountId: 1,
            date: new Date(today.getFullYear(), today.getMonth(), 15).toISOString()
        },
        {
            id: 6,
            type: 'expense',
            amount: 89,
            description: 'Cinema',
            categoryId: 6,
            accountId: 2,
            date: new Date(today.getFullYear(), today.getMonth(), 16).toISOString()
        }
    ];
}

// ============================================
// INICIALIZAÇÃO
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initializeSampleData();
    setupEventListeners();
    checkAuth();
});

// ============================================
// AUTENTICAÇÃO
// ============================================
function checkAuth() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        AppState.currentUser = JSON.parse(user);
        showDashboard();
    } else {
        showAuthScreen();
    }
}

function showAuthScreen() {
    document.getElementById('auth-screen').classList.add('active');
    document.getElementById('dashboard-screen').classList.remove('active');
}

function showDashboard() {
    document.getElementById('auth-screen').classList.remove('active');
    document.getElementById('dashboard-screen').classList.add('active');
    document.getElementById('user-name').textContent = AppState.currentUser?.name || 'Usuário';
    updateDashboard();
}

function login(email, password) {
    // Simulação de login
    const user = { name: 'João Silva', email: email };
    AppState.currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    showDashboard();
}

function register(name, email, password) {
    // Simulação de registro
    const user = { name: name, email: email };
    AppState.currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    showDashboard();
}

function logout() {
    AppState.currentUser = null;
    localStorage.removeItem('currentUser');
    showAuthScreen();
}

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
    // Auth tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tab = e.target.dataset.tab;
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            e.target.classList.add('active');
            document.getElementById(`${tab}-form`).classList.add('active');
        });
    });

    // Login form
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        const password = e.target.querySelector('input[type="password"]').value;
        login(email, password);
    });

    // Register form
    document.getElementById('register-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = e.target.querySelector('input[type="text"]').value;
        const email = e.target.querySelector('input[type="email"]').value;
        const password = e.target.querySelector('input[type="password"]').value;
        register(name, email, password);
    });

    // Menu toggle
    document.getElementById('menu-toggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('active');
    });

    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const page = e.currentTarget.dataset.page;
            navigateToPage(page);
        });
    });

    // Logout
    document.getElementById('logout-btn').addEventListener('click', logout);

    // Modals
    document.getElementById('add-transaction-btn').addEventListener('click', () => openModal('transaction-modal'));
    document.getElementById('add-account-btn').addEventListener('click', () => openModal('account-modal'));
    document.getElementById('add-category-btn').addEventListener('click', () => openModal('category-modal'));

    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal').classList.remove('active');
        });
    });

    // Type toggle in transaction form
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
        });
    });

    // Forms
    document.getElementById('transaction-form').addEventListener('submit', handleTransactionSubmit);
    document.getElementById('account-form').addEventListener('submit', handleAccountSubmit);
    document.getElementById('category-form').addEventListener('submit', handleCategorySubmit);

    // View all transactions
    document.getElementById('view-all-btn').addEventListener('click', () => navigateToPage('transactions'));
}

// ============================================
// NAVEGAÇÃO
// ============================================
function navigateToPage(page) {
    AppState.currentPage = page;
    
    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === page) {
            item.classList.add('active');
        }
    });

    // Update pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${page}`).classList.add('active');

    // Update header title
    document.querySelector('.header-left h2').textContent = 
        page.charAt(0).toUpperCase() + page.slice(1);

    // Load page data
    if (page === 'dashboard') updateDashboard();
    if (page === 'transactions') updateTransactionsList();
    if (page === 'accounts') updateAccountsList();
    if (page === 'categories') updateCategoriesList();
    if (page === 'reports') updateReports();

    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('active');
    }
}

// ============================================
// MODAL
// ============================================
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    
    // Populate form selects
    if (modalId === 'transaction-modal') {
        populateTransactionForm();
    }
}

function populateTransactionForm() {
    const categorySelect = document.querySelector('#transaction-form select');
    const accountSelect = document.querySelectorAll('#transaction-form select')[1];
    
    // Categories
    categorySelect.innerHTML = '<option value="">Selecione uma categoria</option>';
    AppState.categories.forEach(cat => {
        categorySelect.innerHTML += `<option value="${cat.id}">${cat.name}</option>`;
    });

    // Accounts
    accountSelect.innerHTML = '<option value="">Selecione uma conta</option>';
    AppState.accounts.forEach(acc => {
        accountSelect.innerHTML += `<option value="${acc.id}">${acc.name}</option>`;
    });

    // Set today's date
    const dateInput = document.querySelector('#transaction-form input[type="date"]');
    dateInput.value = new Date().toISOString().split('T')[0];
}

// ============================================
// FORMS HANDLERS
// ============================================
function handleTransactionSubmit(e) {
    e.preventDefault();
    
    const type = document.querySelector('.type-btn.active').dataset.type;
    const amount = parseFloat(e.target.querySelector('input[type="number"]').value);
    const description = e.target.querySelector('input[type="text"]').value;
    const categoryId = parseInt(e.target.querySelectorAll('select')[0].value);
    const accountId = parseInt(e.target.querySelectorAll('select')[1].value);
    const date = e.target.querySelector('input[type="date"]').value;

    const transaction = {
        id: Date.now(),
        type,
        amount,
        description,
        categoryId,
        accountId,
        date: new Date(date).toISOString()
    };

    AppState.transactions.push(transaction);
    
    // Update account balance
    const account = AppState.accounts.find(a => a.id === accountId);
    if (account) {
        if (type === 'income') {
            account.currentBalance += amount;
        } else {
            account.currentBalance -= amount;
        }
    }

    document.getElementById('transaction-modal').classList.remove('active');
    e.target.reset();
    
    if (AppState.currentPage === 'dashboard') updateDashboard();
    if (AppState.currentPage === 'transactions') updateTransactionsList();
}

function handleAccountSubmit(e) {
    e.preventDefault();
    
    const name = e.target.querySelector('input[type="text"]').value;
    const type = e.target.querySelector('select').value;
    const initialBalance = parseFloat(e.target.querySelector('input[type="number"]').value);

    const account = {
        id: Date.now(),
        name,
        type,
        initialBalance,
        currentBalance: initialBalance
    };

    AppState.accounts.push(account);
    
    document.getElementById('account-modal').classList.remove('active');
    e.target.reset();
    updateAccountsList();
}

function handleCategorySubmit(e) {
    e.preventDefault();
    
    const name = e.target.querySelector('input[type="text"]').value;
    const type = e.target.querySelector('select').value;
    const color = e.target.querySelector('input[type="color"]').value;

    const category = {
        id: Date.now(),
        name,
        type,
        color
    };

    AppState.categories.push(category);
    
    document.getElementById('category-modal').classList.remove('active');
    e.target.reset();
    updateCategoriesList();
}

// ============================================
// CÁLCULOS
// ============================================
function calculateTotals() {
    const income = AppState.transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const expense = AppState.transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const balance = income - expense;
    
    return { income, expense, balance };
}

function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('pt-BR');
}

// ============================================
// DASHBOARD
// ============================================
function updateDashboard() {
    const { income, expense, balance } = calculateTotals();
    
    document.getElementById('total-income').textContent = formatCurrency(income);
    document.getElementById('total-expense').textContent = formatCurrency(expense);
    document.getElementById('total-balance').textContent = formatCurrency(balance);
    
    updateRecentTransactions();
    updateExpensesChart();
}

function updateRecentTransactions() {
    const container = document.getElementById('recent-transactions-list');
    const recentTransactions = AppState.transactions
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
    
    container.innerHTML = recentTransactions.map(t => {
        const category = AppState.categories.find(c => c.id === t.categoryId);
        return `
            <div class="transaction-item ${t.type}">
                <div class="transaction-icon">
                    <i class="fas fa-${t.type === 'income' ? 'arrow-up' : 'arrow-down'}"></i>
                </div>
                <div class="transaction-details">
                    <h5>${t.description}</h5>
                    <span>${category?.name || 'Sem categoria'} • ${formatDate(t.date)}</span>
                </div>
                <div class="transaction-amount">
                    ${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount)}
                </div>
            </div>
        `;
    }).join('');
}

function updateExpensesChart() {
    const canvas = document.getElementById('expenses-chart');
    const ctx = canvas.getContext('2d');
    
    // Destroy previous chart if exists
    if (AppState.charts.expenses) {
        AppState.charts.expenses.destroy();
    }
    
    // Calculate expenses by category
    const expensesByCategory = {};
    AppState.transactions
        .filter(t => t.type === 'expense')
        .forEach(t => {
            const category = AppState.categories.find(c => c.id === t.categoryId);
            const catName = category?.name || 'Sem categoria';
            expensesByCategory[catName] = (expensesByCategory[catName] || 0) + t.amount;
        });
    
    const labels = Object.keys(expensesByCategory);
    const data = Object.values(expensesByCategory);
    const colors = labels.map(label => {
        const category = AppState.categories.find(c => c.name === label);
        return category?.color || '#6b7280';
    });
    
    AppState.charts.expenses = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors,
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// ============================================
// TRANSAÇÕES
// ============================================
function updateTransactionsList() {
    const container = document.getElementById('transactions-list');
    const transactions = AppState.transactions
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    
    container.innerHTML = transactions.map(t => {
        const category = AppState.categories.find(c => c.id === t.categoryId);
        const account = AppState.accounts.find(a => a.id === t.accountId);
        return `
            <div class="transaction-item ${t.type}">
                <div class="transaction-icon">
                    <i class="fas fa-${t.type === 'income' ? 'arrow-up' : 'arrow-down'}"></i>
                </div>
                <div class="transaction-details">
                    <h5>${t.description}</h5>
                    <span>${category?.name || 'Sem categoria'} • ${account?.name || 'Sem conta'} • ${formatDate(t.date)}</span>
                </div>
                <div class="transaction-amount">
                    ${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount)}
                </div>
            </div>
        `;
    }).join('');
}

// ============================================
// CONTAS
// ============================================
function updateAccountsList() {
    const container = document.getElementById('accounts-grid');
    
    container.innerHTML = AppState.accounts.map(account => {
        const icon = {
            checking: 'university',
            savings: 'piggy-bank',
            investment: 'chart-line',
            cash: 'wallet'
        }[account.type] || 'credit-card';
        
        return `
            <div class="account-card">
                <div class="account-header">
                    <div class="account-icon">
                        <i class="fas fa-${icon}"></i>
                    </div>
                    <div class="account-balance">
                        <span>Saldo Atual</span>
                        <h4>${formatCurrency(account.currentBalance)}</h4>
                    </div>
                </div>
                <div class="account-name">${account.name}</div>
            </div>
        `;
    }).join('');
}

// ============================================
// CATEGORIAS
// ============================================
function updateCategoriesList() {
    const container = document.getElementById('categories-grid');
    
    container.innerHTML = AppState.categories.map(category => {
        const typeLabel = category.type === 'income' ? 'Receita' : 'Despesa';
        return `
            <div class="category-card" style="border-left-color: ${category.color}">
                <h5>${category.name}</h5>
                <span>${typeLabel}</span>
            </div>
        `;
    }).join('');
}

// ============================================
// RELATÓRIOS
// ============================================
function updateReports() {
    updateMonthlyChart();
    updateComparisonChart();
}

function updateMonthlyChart() {
    const canvas = document.getElementById('monthly-chart');
    const ctx = canvas.getContext('2d');
    
    if (AppState.charts.monthly) {
        AppState.charts.monthly.destroy();
    }
    
    // Get last 6 months
    const months = [];
    const incomeData = [];
    const expenseData = [];
    
    for (let i = 5; i >= 0; i--) {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        months.push(date.toLocaleDateString('pt-BR', { month: 'short' }));
        
        const monthIncome = AppState.transactions
            .filter(t => {
                const tDate = new Date(t.date);
                return t.type === 'income' && 
                       tDate.getMonth() === date.getMonth() &&
                       tDate.getFullYear() === date.getFullYear();
            })
            .reduce((sum, t) => sum + t.amount, 0);
        
        const monthExpense = AppState.transactions
            .filter(t => {
                const tDate = new Date(t.date);
                return t.type === 'expense' && 
                       tDate.getMonth() === date.getMonth() &&
                       tDate.getFullYear() === date.getFullYear();
            })
            .reduce((sum, t) => sum + t.amount, 0);
        
        incomeData.push(monthIncome);
        expenseData.push(monthExpense);
    }
    
    AppState.charts.monthly = new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'Receitas',
                    data: incomeData,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Despesas',
                    data: expenseData,
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function updateComparisonChart() {
    const canvas = document.getElementById('comparison-chart');
    const ctx = canvas.getContext('2d');
    
    if (AppState.charts.comparison) {
        AppState.charts.comparison.destroy();
    }
    
    const { income, expense } = calculateTotals();
    
    AppState.charts.comparison = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Receitas', 'Despesas'],
            datasets: [{
                data: [income, expense],
                backgroundColor: ['#10b981', '#ef4444'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}