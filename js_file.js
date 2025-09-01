// Global state
let state = {
    activeTab: 'dashboard',
    isEditing: false,
    showWorkForm: false,
    links: {
        whatsapp: 'https://wa.me/1234567890',
        telegram: 'https://t.me/username'
    },
    tempLinks: {
        whatsapp: 'https://wa.me/1234567890',
        telegram: 'https://t.me/username'
    },
    postedWorks: [
        {
            id: 1,
            title: 'ID Document Verification',
            description: 'Verify passport and national ID documents for new customers',
            payment: '$25',
            deadline: '2025-09-05',
            category: 'id-verification',
            priority: 'normal',
            estimatedTime: '2 hours',
            clientName: 'FinTech Solutions',
            postedDate: '2025-08-30',
            status: 'open'
        },
        {
            id: 2,
            title: 'Address Verification Task',
            description: 'Verify residential addresses through document review',
            payment: '$35',
            deadline: '2025-09-03',
            category: 'address-verification',
            priority: 'high',
            estimatedTime: '3 hours',
            clientName: 'Banking Corp',
            postedDate: '2025-08-29',
            status: 'open'
        }
    ]
};

// DOM Elements
const elements = {
    navTabs: document.querySelectorAll('.nav-tab'),
    tabContents: document.querySelectorAll('.tab-content'),
    editLinksBtn: document.getElementById('edit-links-btn'),
    editForm: document.getElementById('edit-form'),
    whatsappInput: document.getElementById('whatsapp-input'),
    telegramInput: document.getElementById('telegram-input'),
    saveLinksBtn: document.getElementById('save-links'),
    cancelEditBtn: document.getElementById('cancel-edit'),
    whatsappBtn: document.getElementById('whatsapp-btn'),
    telegramBtn: document.getElementById('telegram-btn'),
    activeWorkBtn: document.getElementById('active-work-btn'),
    workForm: document.getElementById('work-form'),
    closeFormBtn: document.getElementById('close-form'),
    addWorkBtn: document.getElementById('add-work-btn'),
    postWorkBtn: document.getElementById('post-work-btn'),
    workList: document.getElementById('work-list'),
    // Stats elements
    totalWorks: document.getElementById('total-works'),
    openWorks: document.getElementById('open-works'),
    totalValue: document.getElementById('total-value'),
    manageTotalWorks: document.getElementById('manage-total-works'),
    manageOpenWorks: document.getElementById('manage-open-works'),
    manageTotalValue: document.getElementById('manage-total-value')
};

// Helper Functions
function formatCurrency(amount) {
    return amount.toFixed(0);
}

function getPriorityClass(priority) {
    const classes = {
        low: 'priority-low',
        normal: 'priority-normal',
        high: 'priority-high',
        urgent: 'priority-urgent'
    };
    return classes[priority] || 'priority-normal';
}

function getStatusClass(status) {
    return status === 'open' ? 'status-open' : 'status-closed';
}

function calculateStats() {
    const totalWorks = state.postedWorks.length;
    const openWorks = state.postedWorks.filter(w => w.status === 'open').length;
    const totalPayments = state.postedWorks.reduce((sum, work) => {
        const amount = parseFloat(work.payment.replace(/[^0-9.]/g, '') || 0);
        return sum + amount;
    }, 0);
    
    return { totalWorks, openWorks, totalPayments };
}

function updateStats() {
    const stats = calculateStats();
    
    // Update dashboard stats
    if (elements.totalWorks) elements.totalWorks.textContent = stats.totalWorks;
    if (elements.openWorks) elements.openWorks.textContent = stats.openWorks;
    if (elements.totalValue) elements.totalValue.textContent = `$${formatCurrency(stats.totalPayments)}`;
    
    // Update manage stats
    if (elements.manageTotalWorks) elements.manageTotalWorks.textContent = stats.totalWorks;
    if (elements.manageOpenWorks) elements.manageOpenWorks.textContent = stats.openWorks;
    if (elements.manageTotalValue) elements.manageTotalValue.textContent = `$${formatCurrency(stats.totalPayments)}`;
}

function showTab(tabId) {
    // Hide all tab contents
    elements.tabContents.forEach(content => {
        content.classList.remove('active');
    });
    
    // Remove active class from all nav tabs
    elements.navTabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab content
    const selectedContent = document.getElementById(tabId);
    if (selectedContent) {
        selectedContent.classList.add('active');
    }
    
    // Add active class to selected nav tab
    const selectedTab = document.querySelector(`[data-tab="${tabId}"]`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    state.activeTab = tabId;
    
    // Update work list if switching to work tab
    if (tabId === 'work') {
        renderWorkList();
    }
}

function toggleEditForm() {
    state.isEditing = !state.isEditing;
    
    if (state.isEditing) {
        elements.editForm.classList.remove('hidden');
        elements.editLinksBtn.innerHTML = '<i class="fas fa-edit"></i> Cancel Edit';
        elements.whatsappInput.value = state.tempLinks.whatsapp;
        elements.telegramInput.value = state.tempLinks.telegram;
    } else {
        elements.editForm.classList.add('hidden');
        elements.editLinksBtn.innerHTML = '<i class="fas fa-edit"></i> Edit Contact Links';
        // Reset temp links
        state.tempLinks = { ...state.links };
    }
}

function saveLinks() {
    state.links.whatsapp = elements.whatsappInput.value || state.links.whatsapp;
    state.links.telegram = elements.telegramInput.value || state.links.telegram;
    state.tempLinks = { ...state.links };
    
    toggleEditForm();
    alert('Links saved successfully!');
}

function toggleWorkForm() {
    state.showWorkForm = !state.showWorkForm;
    
    if (state.showWorkForm) {
        elements.workForm.classList.remove('hidden');
        elements.activeWorkBtn.style.background = '#15803d';
    } else {
        elements.workForm.classList.add('hidden');
        elements.activeWorkBtn.style.background = '';
        clearWorkForm();
    }
}

function clearWorkForm() {
    document.getElementById('work-title').value = '';
    document.getElementById('client-name').value = '';
    document.getElementById('work-category').value = 'id-verification';
    document.getElementById('work-description').value = '';
    document.getElementById('work-payment').value = '';
    document.getElementById('work-time').value = '';
    document.getElementById('work-priority').value = 'normal';
    document.getElementById('work-deadline').value = '';
}

function postWork() {
    const title = document.getElementById('work-title').value.trim();
    const clientName = document.getElementById('client-name').value.trim();
    const description = document.getElementById('work-description').value.trim();
    const payment = document.getElementById('work-payment').value.trim();
    
    if (!title || !clientName || !description || !payment) {
        alert('Please fill in all required fields: Title, Description, Payment, and Client Name');
        return;
    }
    
    const newWork = {
        id: Date.now(),
        title: title,
        clientName: clientName,
        description: description,
        payment: payment,
        category: document.getElementById('work-category').value,
        priority: document.getElementById('work-priority').value,
        estimatedTime: document.getElementById('work-time').value,
        deadline: document.getElementById('work-deadline').value,
        postedDate: new Date().toLocaleDateString(),
        status: 'open'
    };
    
    state.postedWorks.unshift(newWork);
    updateStats();
    renderWorkList();
    toggleWorkForm();
    
    alert(`Work posted successfully!\nTitle: ${title}\nPayment: ${payment}`);
}

function deleteWork(id) {
    if (confirm('Are you sure you want to delete this work post?')) {
        state.postedWorks = state.postedWorks.filter(work => work.id !== id);
        updateStats();
        renderWorkList();
    }
}

function toggleWorkStatus(id) {
    state.postedWorks = state.postedWorks.map(work => 
        work.id === id 
            ? { ...work, status: work.status === 'open' ? 'closed' : 'open' }
            : work
    );
    updateStats();
    renderWorkList();
}

function renderWorkList() {
    if (!elements.workList) return;
    
    if (state.postedWorks.length === 0) {
        elements.workList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-briefcase"></i>
                <p>No work posted yet</p>
                <p class="subtitle">Click "Active Work" to post your first KYC job</p>
            </div>
        `;
        return;
    }
    
    elements.workList.innerHTML = state.postedWorks.map(work => `
        <div class="work-item">
            <div class="work-header">
                <div class="work-info">
                    <div class="work-title">
                        <h4>${work.title}</h4>
                        <span class="badge ${getPriorityClass(work.priority)}">${work.priority}</span>
                        <span class="badge ${getStatusClass(work.status)}">${work.status}</span>
                    </div>
                    <p class="work-description">${work.description}</p>
                    <p class="work-client">Client: ${work.clientName}</p>
                </div>
                <button class="delete-btn" onclick="deleteWork(${work.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
            
            <div class="work-tags">
                <span class="tag payment">💰 ${work.payment}</span>
                ${work.deadline ? `<span class="tag deadline">📅 ${work.deadline}</span>` : ''}
                ${work.estimatedTime ? `<span class="tag time">⏱️ ${work.estimatedTime}</span>` : ''}
                <span class="tag category">${work.category.replace('-', ' ')}</span>
            </div>

            <div class="work-actions">
                <button class="btn ${work.status === 'open' ? 'btn-gray' : 'btn-green'}" onclick="toggleWorkStatus(${work.id})">
                    ${work.status === 'open' ? 'Close Work' : 'Reopen Work'}
                </button>
                <button class="btn btn-blue">
                    <i class="fas fa-eye"></i>
                    View Details
                </button>
            </div>
        </div>
    `).join('');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Tab navigation
    elements.navTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            showTab(tabId);
        });
    });

    // Edit links functionality
    if (elements.editLinksBtn) {
        elements.editLinksBtn.addEventListener('click', toggleEditForm);
    }
    
    if (elements.saveLinksBtn) {
        elements.saveLinksBtn.addEventListener('click', saveLinks);
    }
    
    if (elements.cancelEditBtn) {
        elements.cancelEditBtn.addEventListener('click', toggleEditForm);
    }

    // Update temp links when inputs change
    if (elements.whatsappInput) {
        elements.whatsappInput.addEventListener('input', function() {
            state.tempLinks.whatsapp = this.value;
        });
    }
    
    if (elements.telegramInput) {
        elements.telegramInput.addEventListener('input', function() {
            state.tempLinks.telegram = this.value;
        });
    }

    // Contact buttons
    if (elements.whatsappBtn) {
        elements.whatsappBtn.addEventListener('click', function() {
            window.open(state.links.whatsapp, '_blank');
        });
    }
    
    if (elements.telegramBtn) {
        elements.telegramBtn.addEventListener('click', function() {
            window.open(state.links.telegram, '_blank');
        });
    }

    // Work form functionality
    if (elements.activeWorkBtn) {
        elements.activeWorkBtn.addEventListener('click', toggleWorkForm);
    }
    
    if (elements.addWorkBtn) {
        elements.addWorkBtn.addEventListener('click', toggleWorkForm);
    }
    
    if (elements.closeFormBtn) {
        elements.closeFormBtn.addEventListener('click', toggleWorkForm);
    }
    
    if (elements.postWorkBtn) {
        elements.postWorkBtn.addEventListener('click', postWork);
    }

    // Initialize
    updateStats();
    renderWorkList();
    
    // Set initial input values
    if (elements.whatsappInput) {
        elements.whatsappInput.value = state.links.whatsapp;
    }
    if (elements.telegramInput) {
        elements.telegramInput.value = state.links.telegram;
    }
});

// Button animation effects
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn')) {
        e.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            e.target.style.transform = 'scale(1)';
        }, 150);
    }
});

// Progress bar animation for categories
document.addEventListener('DOMContentLoaded', function() {
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const width = bar.nextElementSibling.textContent;
        bar.style.setProperty('--width', width);
    });
});

// Form validation
function validateWorkForm() {
    const requiredFields = [
        'work-title',
        'client-name', 
        'work-description',
        'work-payment'
    ];
    
    let isValid = true;
    const errors = [];
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field || !field.value.trim()) {
            isValid = false;
            errors.push(fieldId.replace('work-', '').replace('-', ' '));
        }
    });
    
    if (!isValid) {
        alert(`Please fill in the following required fields: ${errors.join(', ')}`);
    }
    
    return isValid;
}

// Enhanced post work function with validation
function postWorkValidated() {
    if (!validateWorkForm()) {
        return;
    }
    postWork();
}

// Update the event listener for post work button
document.addEventListener('DOMContentLoaded', function() {
    if (elements.postWorkBtn) {
        elements.postWorkBtn.removeEventListener('click', postWork);
        elements.postWorkBtn.addEventListener('click', postWorkValidated);
    }
});

// Local storage functions for persistence
function saveToStorage() {
    try {
        localStorage.setItem('kycWorkData', JSON.stringify({
            links: state.links,
            postedWorks: state.postedWorks
        }));
    } catch (error) {
        console.warn('Could not save to local storage:', error);
    }
}

function loadFromStorage() {
    try {
        const saved = localStorage.getItem('kycWorkData');
        if (saved) {
            const data = JSON.parse(saved);
            if (data.links) {
                state.links = { ...state.links, ...data.links };
                state.tempLinks = { ...state.links };
            }
            if (data.postedWorks && Array.isArray(data.postedWorks)) {
                state.postedWorks = data.postedWorks;
            }
        }
    } catch (error) {
        console.warn('Could not load from local storage:', error);
    }
}

// Auto-save functionality
function setupAutoSave() {
    // Save data whenever state changes
    const originalPostWork = postWork;
    window.postWork = function() {
        originalPostWork();
        saveToStorage();
    };
    
    const originalDeleteWork = deleteWork;
    window.deleteWork = function(id) {
        originalDeleteWork(id);
        saveToStorage();
    };
    
    const originalToggleWorkStatus = toggleWorkStatus;
    window.toggleWorkStatus = function(id) {
        originalToggleWorkStatus(id);
        saveToStorage();
    };
    
    const originalSaveLinks = saveLinks;
    window.saveLinks = function() {
        originalSaveLinks();
        saveToStorage();
    };
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadFromStorage();
    setupAutoSave();
    updateStats();
    renderWorkList();
});