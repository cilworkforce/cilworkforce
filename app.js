const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// ==================== IMPORT ALL MODELS ====================
const Users = require('./models/users');
const Workers = require('./models/workers');
const Vendors = require('./models/vendors');
const Employers = require('./models/employers');
const Staff = require('./models/staff');
const Verification = require('./models/verification');
const Contracts = require('./models/contracts');
const Payments = require('./models/payments');
const Reports = require('./models/reports');
const AuditLog = require('./models/auditlog');
const Settings = require('./models/settings');

// ==================== MIDDLEWARE ====================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use(async (req, res, next) => {
    const start = Date.now();
    res.on('finish', async () => {
        const duration = Date.now() - start;
        await AuditLog.log({
            userId: req.user?.id || 'system',
            action: `${req.method} ${req.path}`,
            category: 'request',
            status: res.statusCode < 400 ? 'success' : 'error',
            ipAddress: req.ip,
            userAgent: req.headers['user-agent'],
            details: {
                method: req.method,
                path: req.path,
                statusCode: res.statusCode,
                duration: `${duration}ms`
            }
        });
    });
    next();
});

// ==================== SERVE STATIC FILES ====================
// Serve the root directory
app.use(express.static(__dirname));

// Serve admin folder
app.use('/admin', express.static(path.join(__dirname, 'admin')));

// Serve dashboards and all subfolders
app.use('/dashboards', express.static(path.join(__dirname, 'dashboards')));

// Serve public folder
app.use('/public', express.static(path.join(__dirname, 'public')));

// Also serve public at root level for main pages
app.use(express.static(path.join(__dirname, 'public')));

// ==================== API ROUTES ====================

// Users API
app.get('/api/users', async (req, res) => {
    try {
        const users = await Users.getAll();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/users/:id', async (req, res) => {
    try {
        const user = await Users.getById(req.params.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/users', async (req, res) => {
    try {
        const newUser = await Users.create(req.body);
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/users/:id', async (req, res) => {
    try {
        const updatedUser = await Users.update(req.params.id, req.body);
        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/users/:id', async (req, res) => {
    try {
        await Users.delete(req.params.id);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Workers API
app.get('/api/workers', async (req, res) => {
    try {
        const workers = await Workers.getAll();
        res.json(workers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/workers/:id', async (req, res) => {
    try {
        const worker = await Workers.getById(req.params.id);
        if (!worker) {
            return res.status(404).json({ error: 'Worker not found' });
        }
        res.json(worker);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/workers/status/:status', async (req, res) => {
    try {
        const workers = await Workers.getByStatus(req.params.status);
        res.json(workers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/workers', async (req, res) => {
    try {
        const newWorker = await Workers.create(req.body);
        res.status(201).json(newWorker);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/workers/:id', async (req, res) => {
    try {
        const updatedWorker = await Workers.update(req.params.id, req.body);
        res.json(updatedWorker);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/workers/:id', async (req, res) => {
    try {
        await Workers.delete(req.params.id);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Vendors API
app.get('/api/vendors', async (req, res) => {
    try {
        const vendors = await Vendors.getAll();
        res.json(vendors);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/vendors/:id', async (req, res) => {
    try {
        const vendor = await Vendors.getById(req.params.id);
        if (!vendor) {
            return res.status(404).json({ error: 'Vendor not found' });
        }
        res.json(vendor);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/vendors', async (req, res) => {
    try {
        const newVendor = await Vendors.create(req.body);
        res.status(201).json(newVendor);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/vendors/:id', async (req, res) => {
    try {
        const updatedVendor = await Vendors.update(req.params.id, req.body);
        res.json(updatedVendor);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Employers API
app.get('/api/employers', async (req, res) => {
    try {
        const employers = await Employers.getAll();
        res.json(employers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/employers/:id', async (req, res) => {
    try {
        const employer = await Employers.getById(req.params.id);
        if (!employer) {
            return res.status(404).json({ error: 'Employer not found' });
        }
        res.json(employer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/employers', async (req, res) => {
    try {
        const newEmployer = await Employers.create(req.body);
        res.status(201).json(newEmployer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/employers/:id', async (req, res) => {
    try {
        const updatedEmployer = await Employers.update(req.params.id, req.body);
        res.json(updatedEmployer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Staff API
app.get('/api/staff', async (req, res) => {
    try {
        const staff = await Staff.getAll();
        res.json(staff);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/staff/:id', async (req, res) => {
    try {
        const staffMember = await Staff.getById(req.params.id);
        if (!staffMember) {
            return res.status(404).json({ error: 'Staff member not found' });
        }
        res.json(staffMember);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/staff', async (req, res) => {
    try {
        const newStaff = await Staff.create(req.body);
        res.status(201).json(newStaff);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Verification API
app.get('/api/verification/pending', async (req, res) => {
    try {
        const pending = await Verification.getPendingVerifications();
        res.json(pending);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/verification/verify/:userId', async (req, res) => {
    try {
        const result = await Verification.verifyUser(req.params.userId, req.body);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/verification/status/:userId', async (req, res) => {
    try {
        const status = await Verification.getVerificationStatus(req.params.userId);
        res.json(status);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Contracts API
app.get('/api/contracts', async (req, res) => {
    try {
        const contracts = await Contracts.getAll();
        res.json(contracts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/contracts/:id', async (req, res) => {
    try {
        const contract = await Contracts.getById(req.params.id);
        if (!contract) {
            return res.status(404).json({ error: 'Contract not found' });
        }
        res.json(contract);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/contracts', async (req, res) => {
    try {
        const newContract = await Contracts.create(req.body);
        res.status(201).json(newContract);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/contracts/:id/sign', async (req, res) => {
    try {
        const signed = await Contracts.signContract(req.params.id, req.body);
        res.json(signed);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Payments API
app.get('/api/payments', async (req, res) => {
    try {
        const payments = await Payments.getAll();
        res.json(payments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/payments/process', async (req, res) => {
    try {
        const payment = await Payments.processPayment(req.body);
        res.status(201).json(payment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/payments/user/:userId', async (req, res) => {
    try {
        const payments = await Payments.getUserPayments(req.params.userId);
        res.json(payments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/payments/status/:paymentId', async (req, res) => {
    try {
        const status = await Payments.getPaymentStatus(req.params.paymentId);
        res.json(status);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Reports API
app.get('/api/reports', async (req, res) => {
    try {
        const reports = await Reports.getAll();
        res.json(reports);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/reports/generate', async (req, res) => {
    try {
        const report = await Reports.generate(req.body);
        res.json(report);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/reports/:id', async (req, res) => {
    try {
        const report = await Reports.getById(req.params.id);
        if (!report) {
            return res.status(404).json({ error: 'Report not found' });
        }
        res.json(report);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/reports/export/:id/:format', async (req, res) => {
    try {
        const exported = await Reports.exportReport(req.params.id, req.params.format);
        res.json(exported);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Audit Log API
app.get('/api/audit', async (req, res) => {
    try {
        const logs = await AuditLog.getAll();
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/audit/user/:userId', async (req, res) => {
    try {
        const logs = await AuditLog.getUserLogs(req.params.userId);
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/audit/date-range', async (req, res) => {
    try {
        const { start, end } = req.query;
        const logs = await AuditLog.getByDateRange(new Date(start), new Date(end));
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/audit/category/:category', async (req, res) => {
    try {
        const logs = await AuditLog.getByCategory(req.params.category);
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Settings API
app.get('/api/settings', async (req, res) => {
    try {
        const settings = Settings.getAll();
        res.json(settings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/settings/public', (req, res) => {
    try {
        const publicSettings = Settings.getPublicSettings();
        res.json(publicSettings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/settings/:path', (req, res) => {
    try {
        const value = Settings.get(req.params.path.replace(/-/g, '.'));
        res.json({ value });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/settings/:path', async (req, res) => {
    try {
        const path = req.params.path.replace(/-/g, '.');
        await Settings.set(path, req.body.value);
        res.json({ success: true, path, value: req.body.value });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/settings/reset', async (req, res) => {
    try {
        const settings = await Settings.reset();
        res.json(settings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/settings/reset/:section', async (req, res) => {
    try {
        const settings = await Settings.resetSection(req.params.section);
        res.json(settings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Dashboard Stats API
app.get('/api/stats/dashboard', async (req, res) => {
    try {
        const stats = {
            users: {
                total: (await Users.getAll()).length,
                active: (await Users.getByStatus('active')).length,
                pending: (await Users.getByStatus('pending')).length
            },
            workers: {
                total: (await Workers.getAll()).length,
                verified: (await Workers.getByStatus('verified')).length,
                available: (await Workers.getByStatus('available')).length
            },
            employers: {
                total: (await Employers.getAll()).length,
                verified: (await Employers.getByStatus('verified')).length,
                active: (await Employers.getByStatus('active')).length
            },
            contracts: {
                total: (await Contracts.getAll()).length,
                active: (await Contracts.getByStatus('active')).length,
                completed: (await Contracts.getByStatus('completed')).length
            },
            payments: {
                total: (await Payments.getAll()).length,
                completed: (await Payments.getByStatus('completed')).length,
                pending: (await Payments.getByStatus('pending')).length,
                volume: (await Payments.getAll()).reduce((sum, p) => sum + (p.amount || 0), 0)
            },
            verification: {
                pending: (await Verification.getPendingVerifications()).length,
                verified: (await Verification.getByStatus('verified')).length,
                rejected: (await Verification.getByStatus('rejected')).length
            }
        };
        res.json(stats);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==================== HEALTH CHECK ====================
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        models: [
            'users', 'workers', 'vendors', 'employers', 'staff',
            'verification', 'contracts', 'payments', 'reports',
            'auditlog', 'settings'
        ]
    });
});

// ==================== REDIRECT / TO INDEX.HTML ====================
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'Index.html'));
});

// ==================== 404 HANDLER ====================
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

// ==================== START SERVER ====================
app.listen(PORT, async () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`\nAccess your pages at:`);
    console.log(`- Homepage: http://localhost:3000/`);
    console.log(`- Admin Panel: http://localhost:3000/admin/`);
    console.log(`- Artisan Dashboard: http://localhost:3000/dashboards/artisan/`);
    console.log(`- Employer Dashboard: http://localhost:3000/dashboards/employer/`);
    console.log(`- Worker Dashboard: http://localhost:3000/dashboards/worker/`);
    
    console.log(`\nAPI Endpoints available:`);
    console.log(`- Users API: http://localhost:3000/api/users`);
    console.log(`- Workers API: http://localhost:3000/api/workers`);
    console.log(`- Vendors API: http://localhost:3000/api/vendors`);
    console.log(`- Employers API: http://localhost:3000/api/employers`);
    console.log(`- Staff API: http://localhost:3000/api/staff`);
    console.log(`- Verification API: http://localhost:3000/api/verification`);
    console.log(`- Contracts API: http://localhost:3000/api/contracts`);
    console.log(`- Payments API: http://localhost:3000/api/payments`);
    console.log(`- Reports API: http://localhost:3000/api/reports`);
    console.log(`- Audit Log API: http://localhost:3000/api/audit`);
    console.log(`- Settings API: http://localhost:3000/api/settings`);
    console.log(`- Dashboard Stats: http://localhost:3000/api/stats/dashboard`);
    console.log(`- Health Check: http://localhost:3000/health`);
    
    console.log(`\nAll files are served with their original folder structure.`);
});