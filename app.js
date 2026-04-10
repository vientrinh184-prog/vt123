// Smart Attendance & HR Dashboard App Logic

const App = {
    state: {
        role: 'field', // 'field' | 'hr'
        isCheckedIn: false,
        tasks: [
            { id: 1, name: 'CH Tạp hóa Cô Ba', address: '123 Nguyễn Trãi, Q5', status: 'pending' },
            { id: 2, name: 'Đại lý Thành Công', address: '45 Lê Lợi, Q1', status: 'completed' },
            { id: 3, name: 'Siêu thị Mini Vinmart+', address: 'Khu dân cư ABC', status: 'pending' },
            { id: 4, name: 'Tạp hóa Chú Tám', address: 'Hẻm 44, Q8', status: 'pending' }
        ]
    },

    init() {
        this.setupDate();
        this.renderTasks();
        this.setupEventListeners();
        this.applyRole();
    },

    setupDate() {
        const dateEl = document.getElementById('current-date');
        if (dateEl) {
            const today = new Date();
            dateEl.textContent = today.toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        }
    },

    setupEventListeners() {
        // Navigation clicks
        const navItems = document.querySelectorAll('.nav-item, .menu-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                // If it doesn't have data-target, ignore
                if(!item.dataset.target) return;
                
                // Remove active class from siblings depending on context
                if (item.classList.contains('nav-item')) {
                    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
                } else {
                    document.querySelectorAll('.menu-item').forEach(n => n.classList.remove('active'));
                }
                item.classList.add('active');

                // Switch View
                this.switchView(item.dataset.target);
            });
        });

        // Role Selector
        const roleSelect = document.getElementById('role-select');
        if (roleSelect) {
            roleSelect.addEventListener('change', (e) => {
                this.state.role = e.target.value;
                this.applyRole();
            });
        }

        // Attendance Confirm
        const btnConfirm = document.getElementById('btn-confirm-checkin');
        if(btnConfirm) {
            btnConfirm.addEventListener('click', () => {
                this.confirmCheckin();
            });
        }
    },

    switchView(targetId) {
        document.querySelectorAll('.view-section').forEach(section => {
            section.classList.remove('active');
        });
        const target = document.getElementById(targetId);
        if (target) {
            target.classList.add('active');
        }
    },

    applyRole() {
        const bodyEl = document.body;
        const roleTitle = document.getElementById('role-title');

        if (this.state.role === 'field') {
            bodyEl.classList.add('role-field');
            bodyEl.classList.remove('role-hr');
            roleTitle.innerHTML = "<i class='bx bx-mobile'></i> Field App";
            this.switchView('view-dashboard');
            // reset navs
            document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
            document.querySelector('.nav-item[data-target="view-dashboard"]').classList.add('active');
        } else {
            bodyEl.classList.add('role-hr');
            bodyEl.classList.remove('role-field');
            roleTitle.innerHTML = "<i class='bx bx-desktop'></i> Web Dashboard";
            this.switchView('view-hr-dashboard');
            // reset menu
            document.querySelectorAll('.menu-item').forEach(n=>n.classList.remove('active'));
            document.querySelector('.menu-item[data-target="view-hr-dashboard"]').classList.add('active');
        }
    },

    renderTasks() {
        const container = document.getElementById('task-list-container');
        if(!container) return;
        
        container.innerHTML = '';
        this.state.tasks.forEach(task => {
            const isCompleted = task.status === 'completed';
            const icon = isCompleted ? 'bx-check' : 'bx-time';
            
            const html = `
                <div class="task-card ${isCompleted ? 'completed' : ''}" onclick="alert('Mở chi tiết điểm đến: ${task.name}')">
                    <div class="task-info">
                        <h4>${task.name}</h4>
                        <p><i class='bx bx-map'></i> ${task.address}</p>
                    </div>
                    <div class="task-status">
                        <i class='bx ${icon}'></i>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', html);
        });
    },

    toggleAttendanceView() {
        if(this.state.isCheckedIn) {
            // Check out logic
            if(confirm("Bạn muốn Check-out kết thúc ngày làm việc?")) {
                this.state.isCheckedIn = false;
                const btn = document.getElementById('btn-checkin-out');
                btn.classList.remove('checked-in');
                btn.innerHTML = "<i class='bx bx-fingerprint'></i><span>Chấm Công</span>";
                document.getElementById('hours-worked').textContent = "8h 15m"; // mock
                alert("Đã ghi nhận Check-out thành công!");
            }
        } else {
            // Check in logic -> open face scan view
            this.switchView('view-attendance');
        }
    },

    confirmCheckin() {
        // Simulate loading
        const btn = document.getElementById('btn-confirm-checkin');
        btn.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i> Đang xử lý...";
        
        setTimeout(() => {
            this.state.isCheckedIn = true;
            this.switchView('view-dashboard');
            
            // Update big button
            const bigBtn = document.getElementById('btn-checkin-out');
            bigBtn.classList.add('checked-in');
            bigBtn.innerHTML = "<i class='bx bx-log-out-circle'></i><span>Check-out</span>";
            
            // Starts working hours count mock
            document.getElementById('hours-worked').textContent = "0h 1m";
            
            // Reset btn
            btn.innerHTML = "Xác nhận Check-in";
            
            alert('Check-in thành công! Dữ liệu GPS & Khuôn mặt đã được mã hóa gửi về Server.');
        }, 1500);
    }
};

// Expose app to global scope to be called from HTML onclick
window.app = App;

// Init
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
