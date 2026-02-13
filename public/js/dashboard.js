document.addEventListener('DOMContentLoaded', () => {
    // Check Auth
    if (!localStorage.getItem('token')) {
        window.location.href = 'index.html';
    }

    // State
    let currentPage = 1;
    let totalItems = 0;
    const limit = 10;

    // Elements
    const visitorBody = document.getElementById('visitorBody');
    const paginationInfo = document.getElementById('paginationInfo');
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');

    const visitorModal = document.getElementById('visitorModal');
    const exitModal = document.getElementById('exitModal');
    const visitorForm = document.getElementById('visitorForm');
    const exitForm = document.getElementById('exitForm');
    const addVisitorBtn = document.getElementById('addVisitorBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const exportExcelBtn = document.getElementById('exportExcelBtn');
    const exportPdfBtn = document.getElementById('exportPdfBtn');
    const searchInput = document.getElementById('searchInput');

    const dateFilter = document.getElementById('dateFilter');
    const statusFilter = document.getElementById('statusFilter');

    // Initial Load
    fetchVisitors();

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('token');
        window.location.href = 'index.html';
    });

    addVisitorBtn.addEventListener('click', () => {
        document.getElementById('visitorId').value = '';
        document.getElementById('modalTitle').textContent = 'Register Visitor';
        document.getElementById('submitBtnText').textContent = 'Save Record';
        visitorForm.reset();

        // Auto-fill today's date and time
        const now = new Date();
        document.getElementById('visitDate').value = now.toISOString().split('T')[0];
        document.getElementById('entryTime').value = now.toISOString().slice(0, 16);

        visitorModal.style.display = 'flex';
    });

    document.getElementById('closeModal').addEventListener('click', () => {
        visitorModal.style.display = 'none';
    });

    document.getElementById('closeExitModal').addEventListener('click', () => {
        exitModal.style.display = 'none';
    });

    // Auto-sync entryTime date with visitDate
    document.getElementById('visitDate').addEventListener('change', (e) => {
        const datePart = e.target.value;
        const timeInput = document.getElementById('entryTime');
        if (timeInput.value) {
            const currentTimePart = timeInput.value.split('T')[1];
            timeInput.value = `${datePart}T${currentTimePart}`;
        } else {
            timeInput.value = `${datePart}T00:00`;
        }
    });

    document.getElementById('entryTime').addEventListener('change', (e) => {
        if (e.target.value) {
            const datePart = e.target.value.split('T')[0];
            document.getElementById('visitDate').value = datePart;
        }
    });

    visitorForm.addEventListener('submit', async (e) => {


        e.preventDefault();
        const id = document.getElementById('visitorId').value;
        const data = {
            visitorName: document.getElementById('visitorName').value,
            mobileNumber: document.getElementById('mobileNumber').value,
            plateNumber: document.getElementById('plateNumber').value,
            vehicleType: document.getElementById('vehicleType').value,
            visitDate: document.getElementById('visitDate').value,
            entryTime: document.getElementById('entryTime').value,
            entryGate: document.getElementById('entryGate').value,
            purposeOfVisit: document.getElementById('purposeOfVisit').value,
            notes: document.getElementById('notes').value
        };

        try {
            if (id) {
                await api.put(`/visitors/${id}`, data);
            } else {
                await api.post('/visitors', data);
            }
            visitorModal.style.display = 'none';
            fetchVisitors();
        } catch (error) {
            alert(error.message);
        }
    });

    exitForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('exitVisitorId').value;
        const data = {
            exitGate: document.getElementById('exitGate').value,
            exitTime: document.getElementById('exitTime').value
        };

        try {
            await api.put(`/visitors/${id}/exit`, data);
            exitModal.style.display = 'none';
            fetchVisitors();
        } catch (error) {
            alert(error.message);
        }
    });

    searchInput.addEventListener('input', debounce(() => fetchVisitors(true), 500));
    dateFilter.addEventListener('change', () => fetchVisitors(true));
    statusFilter.addEventListener('change', () => fetchVisitors(true));

    const handleExport = (format) => {
        const token = localStorage.getItem('token');
        const plate = searchInput.value;
        const date = dateFilter.value;
        const status = statusFilter.value;
        let url = `/api/visitors/export?format=${format}&token=${token}`;
        if (plate) url += `&plateNumber=${plate}`;
        if (date) url += `&visitDate=${date}`;
        if (status) url += `&status=${status}`;
        window.open(url, '_blank');
    };

    exportExcelBtn.addEventListener('click', () => handleExport('excel'));
    exportPdfBtn.addEventListener('click', () => handleExport('pdf'));


    prevPageBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            fetchVisitors();
        }
    });

    nextPageBtn.addEventListener('click', () => {
        if (currentPage * limit < totalItems) {
            currentPage++;
            fetchVisitors();
        }
    });


    // Functions
    async function fetchVisitors(resetPage = false) {
        if (resetPage) currentPage = 1;

        const plate = searchInput.value;
        const date = dateFilter.value;
        const status = statusFilter.value;
        let url = `/visitors?page=${currentPage}&limit=${limit}&`;
        if (plate) url += `plateNumber=${plate}&`;
        if (date) url += `visitDate=${date}&`;
        if (status) url += `status=${status}&`;

        try {
            const response = await api.get(url);
            const { data, total } = response.data;
            totalItems = total;

            renderTable(data);
            updatePagination();
            // Note: Stats are still based on the filtered results but we might want them restricted to "Today" if no filters
            updateStats(data, total);
        } catch (error) {
            console.error(error);
        }
    }

    function updatePagination() {
        const start = totalItems === 0 ? 0 : (currentPage - 1) * limit + 1;
        const end = Math.min(currentPage * limit, totalItems);
        paginationInfo.textContent = `Showing ${start} to ${end} of ${totalItems} entries`;

        prevPageBtn.disabled = currentPage === 1;
        nextPageBtn.disabled = currentPage * limit >= totalItems;

        prevPageBtn.style.opacity = prevPageBtn.disabled ? '0.5' : '1';
        nextPageBtn.style.opacity = nextPageBtn.disabled ? '0.5' : '1';
    }


    function renderTable(visitors) {
        visitorBody.innerHTML = visitors.map(v => `
            <tr>
                <td>
                    <div style="font-weight: 600;">${v.visitorName}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">${v.mobileNumber}</div>
                </td>
                <td style="font-size: 0.875rem;">${new Date(v.visitDate).toLocaleDateString()}</td>
                <td><code style="background: #f1f5f9; padding: 0.2rem 0.4rem; border-radius: 4px;">${v.plateNumber}</code></td>

                <td style="font-size: 0.875rem;">${v.purposeOfVisit}</td>
                <td>
                    <div style="font-size: 0.875rem;">Gate: ${v.entryGate}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">${new Date(v.entryTime).toLocaleTimeString()}</div>
                </td>
                <td>
                    <span class="badge badge-${v.status.toLowerCase()}">${v.status}</span>
                </td>
                <td>
                    <div style="display: flex; gap: 0.5rem;">
                        <button onclick="viewVisitor(${v.id})" class="btn" style="padding: 0.4rem; width: auto; background: var(--primary);">
                            <i data-lucide="eye" style="width: 16px;"></i>
                        </button>
                        ${v.status === 'ENTERED' ? `
                            <button onclick="openExitModal(${v.id})" class="btn" style="padding: 0.4rem; width: auto; background: var(--accent);">
                                <i data-lucide="log-out" style="width: 16px;"></i>
                            </button>

                            <button onclick="cancelVisitor(${v.id})" class="btn" style="padding: 0.4rem; width: auto; background: var(--warning);">
                                <i data-lucide="x-circle" style="width: 16px;"></i>
                            </button>
                        ` : ''}
                        <button onclick="editVisitor(${JSON.stringify(v).replace(/"/g, '&quot;')})" class="btn" style="padding: 0.4rem; width: auto; background: var(--secondary);">
                            <i data-lucide="edit-3" style="width: 16px;"></i>
                        </button>
                        <button onclick="deleteVisitor(${v.id})" class="btn" style="padding: 0.4rem; width: auto; background: var(--danger);">
                            <i data-lucide="trash-2" style="width: 16px;"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
        lucide.createIcons();
    }

    function updateStats(visitors, total) {
        document.getElementById('statTotal').textContent = total;
        // Currently parked is harder to get total for without a separate query if many pages
        // but for now we'll show it from the current page or just keep it simple.
        // Better: Backend could provide these stats in the response.
        document.getElementById('statEntered').textContent = visitors.filter(v => v.status === 'ENTERED').length;
    }


    window.openExitModal = (id) => {
        document.getElementById('exitVisitorId').value = id;
        document.getElementById('exitTime').value = new Date().toISOString().slice(0, 16);
        exitModal.style.display = 'flex';
    };

    window.editVisitor = (v) => {
        document.getElementById('visitorId').value = v.id;
        document.getElementById('modalTitle').textContent = 'Update Visitor Info';
        document.getElementById('submitBtnText').textContent = 'Update Record';

        document.getElementById('visitorName').value = v.visitorName;
        document.getElementById('mobileNumber').value = v.mobileNumber;
        document.getElementById('plateNumber').value = v.plateNumber;
        document.getElementById('vehicleType').value = v.vehicleType || '4-WHEELER';
        document.getElementById('visitDate').value = v.visitDate.split('T')[0];
        document.getElementById('entryTime').value = new Date(v.entryTime).toISOString().slice(0, 16);
        document.getElementById('entryGate').value = v.entryGate;
        document.getElementById('purposeOfVisit').value = v.purposeOfVisit;
        document.getElementById('notes').value = v.notes || '';

        visitorModal.style.display = 'flex';
    };

    window.cancelVisitor = async (id) => {
        if (confirm('Are you sure you want to cancel this entry?')) {
            try {
                await api.put(`/visitors/${id}/cancel`);
                fetchVisitors();
            } catch (error) {
                alert(error.message);
            }
        }
    };

    window.deleteVisitor = async (id) => {
        if (confirm('Are you sure you want to delete this record permanentally?')) {
            try {
                await api.delete(`/visitors/${id}`);
                fetchVisitors();
            } catch (error) {
                alert(error.message);
            }
        }
    };

    window.viewVisitor = async (id) => {
        try {
            const response = await api.get(`/visitors/${id}`);
            const v = response.data;
            const content = document.getElementById('viewDetailsContent');

            content.innerHTML = `
                <div><strong>Name:</strong><br>${v.visitorName}</div>
                <div><strong>Mobile:</strong><br>${v.mobileNumber}</div>
                <div><strong>Plate Number:</strong><br>${v.plateNumber}</div>
                <div><strong>Vehicle Type:</strong><br>${v.vehicleType || 'N/A'}</div>
                <div><strong>Visit Date:</strong><br>${new Date(v.visitDate).toLocaleDateString()}</div>
                <div><strong>Entry Time:</strong><br>${new Date(v.entryTime).toLocaleString()}</div>
                <div><strong>Entry Gate:</strong><br>${v.entryGate}</div>
                <div><strong>Purpose:</strong><br>${v.purposeOfVisit}</div>
                ${v.exitTime ? `
                    <div><strong>Exit Time:</strong><br>${new Date(v.exitTime).toLocaleString()}</div>
                    <div><strong>Exit Gate:</strong><br>${v.exitGate}</div>
                ` : ''}
                <div style="grid-column: span 2;"><strong>Notes:</strong><br>${v.notes || 'No notes.'}</div>
                <div style="grid-column: span 2;">
                    <strong>Status:</strong> 
                    <span class="badge badge-${v.status.toLowerCase()}">${v.status}</span>
                </div>
            `;

            document.getElementById('viewModal').style.display = 'flex';
        } catch (error) {
            alert('Failed to fetch visitor details: ' + error.message);
        }
    };

    document.getElementById('closeViewModal').addEventListener('click', () => {
        document.getElementById('viewModal').style.display = 'none';
    });

    document.getElementById('closeViewBtn').addEventListener('click', () => {
        document.getElementById('viewModal').style.display = 'none';
    });

    function debounce(func, wait) {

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
});
