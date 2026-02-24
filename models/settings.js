const fs = require('fs').promises;
const path = require('path');

class Settings {
    constructor() {
        this.configPath = path.join(__dirname, '../data/settings.json');
        this.defaultSettings = {
            // General Application Settings
            general: {
                siteName: 'CIL Workforce',
                siteUrl: 'http://localhost:3000',
                adminEmail: 'admin@cilworkforce.com',
                supportEmail: 'support@cilworkforce.com',
                timezone: 'UTC',
                dateFormat: 'MM/DD/YYYY',
                timeFormat: '12h',
                maintenanceMode: false,
                maintenanceMessage: 'Site is under maintenance. Please check back later.',
                debugMode: false
            },

            // Authentication Settings
            auth: {
                allowRegistration: true,
                requireEmailVerification: true,
                requireAdminApproval: false,
                passwordMinLength: 8,
                passwordRequireUppercase: true,
                passwordRequireLowercase: true,
                passwordRequireNumbers: true,
                passwordRequireSpecial: true,
                maxLoginAttempts: 5,
                lockoutDuration: 15, // minutes
                sessionTimeout: 120, // minutes
                rememberMeDays: 30,
                twoFactorAuth: false,
                oauthEnabled: {
                    google: false,
                    facebook: false,
                    linkedin: false,
                    github: false
                }
            },

            // User Settings
            users: {
                defaultUserRole: 'seeker',
                allowUserDeletion: false,
                allowProfileEdits: true,
                allowAvatarUploads: true,
                maxAvatarSize: 5, // MB
                allowedAvatarTypes: ['image/jpeg', 'image/png', 'image/gif'],
                profileCompletionRequired: ['name', 'email', 'phone'],
                inactivityTimeout: 90, // days before marking inactive
                autoDeleteInactive: false,
                inactiveDeleteDays: 365
            },

            // Worker Settings
            workers: {
                requireVerification: true,
                verificationLevels: ['basic', 'documented', 'vetted', 'certified'],
                maxDocumentsPerWorker: 20,
                allowedDocTypes: [
                    'application/pdf',
                    'image/jpeg',
                    'image/png',
                    'application/msword',
                    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
                ],
                maxDocSize: 10, // MB
                skillsRequired: true,
                experienceRequired: true,
                portfolioRequired: false,
                backgroundCheckRequired: true,
                referenceCheckRequired: true
            },

            // Employer Settings
            employers: {
                requireVerification: true,
                maxJobsPerEmployer: 50,
                allowJobPosting: true,
                jobApprovalRequired: false,
                companyProfileRequired: true,
                verificationDocuments: [
                    'business_license',
                    'tax_id',
                    'proof_of_address'
                ],
                maxActiveJobs: 20,
                jobExpiryDays: 30
            },

            // Job Settings
            jobs: {
                allowJobPosting: true,
                requireApproval: false,
                jobExpiryDays: 30,
                maxApplicationsPerJob: 100,
                allowMultipleApplications: false,
                minJobTitleLength: 5,
                maxJobTitleLength: 100,
                minDescriptionLength: 50,
                maxDescriptionLength: 5000,
                requiredJobFields: [
                    'title',
                    'description',
                    'category',
                    'location',
                    'salary',
                    'jobType'
                ],
                jobCategories: [
                    'Construction',
                    'Property Maintenance',
                    'Hospitality',
                    'Agriculture',
                    'Solar Installation',
                    'Security',
                    'Cleaning',
                    'Transport',
                    'Manufacturing',
                    'Retail'
                ],
                jobTypes: [
                    'Full-time',
                    'Part-time',
                    'Contract',
                    'Temporary',
                    'Seasonal',
                    'Internship'
                ]
            },

            // Payment Settings
            payments: {
                currency: 'USD',
                currencySymbol: '$',
                taxRate: 0.08, // 8%
                serviceFee: 0.10, // 10%
                minimumPayment: 10,
                maximumPayment: 10000,
                paymentMethods: [
                    'credit_card',
                    'debit_card',
                    'paypal',
                    'bank_transfer'
                ],
                stripeEnabled: false,
                stripePublicKey: '',
                stripeSecretKey: '',
                paypalEnabled: false,
                paypalClientId: '',
                paypalSecret: '',
                invoicePrefix: 'INV-',
                invoiceDueDays: 7
            },

            // Email Settings
            email: {
                smtpHost: 'smtp.gmail.com',
                smtpPort: 587,
                smtpSecure: true,
                smtpUser: '',
                smtpPass: '',
                fromEmail: 'noreply@cilworkforce.com',
                fromName: 'CIL Workforce',
                sendWelcomeEmail: true,
                sendVerificationEmail: true,
                sendJobAlerts: true,
                sendNewsletter: false,
                emailTemplates: {
                    welcome: 'welcome-email.html',
                    verification: 'email-verification.html',
                    passwordReset: 'password-reset.html',
                    jobAlert: 'job-alert.html',
                    invoice: 'invoice.html'
                }
            },

            // Notification Settings
            notifications: {
                emailNotifications: true,
                pushNotifications: false,
                smsNotifications: false,
                notifyOnApplication: true,
                notifyOnJobPost: true,
                notifyOnMessage: true,
                notifyOnPayment: true,
                notifyOnVerification: true,
                dailyDigest: false,
                weeklyDigest: true
            },

            // Security Settings
            security: {
                rateLimiting: true,
                maxRequestsPerMinute: 60,
                enableCsrf: true,
                enableHelmet: true,
                enableCors: true,
                allowedOrigins: ['http://localhost:3000'],
                sessionSecret: '',
                jwtSecret: '',
                jwtExpiry: '7d',
                encryptionKey: '',
                backupEnabled: true,
                backupFrequency: 'daily', // daily, weekly, monthly
                backupRetention: 30, // days
                logLevel: 'info', // debug, info, warn, error
                auditLogRetention: 90 // days
            },

            // API Settings
            api: {
                rateLimit: 100, // requests per minute
                apiVersion: 'v1',
                enableApiDocs: true,
                apiKeys: false,
                webhookUrl: '',
                webhookSecret: ''
            },

            // SEO Settings
            seo: {
                metaTitle: 'CIL Workforce - Connect with Skilled Workers',
                metaDescription: 'Find skilled workers and job opportunities in construction, property maintenance, hospitality, and more.',
                metaKeywords: 'jobs, workers, employment, construction, hospitality, agriculture',
                googleAnalyticsId: '',
                facebookPixelId: '',
                enableSitemap: true,
                enableRobotsTxt: true
            },

            // Theme Settings
            theme: {
                primaryColor: '#0a5c5c',
                secondaryColor: '#ffb347',
                fontFamily: 'Inter, sans-serif',
                layout: 'wide', // wide, boxed
                sidebarCollapsed: false,
                darkMode: false,
                customCss: '',
                customJs: ''
            },

            // Feature Flags
            features: {
                enableChat: true,
                enableReviews: true,
                enableRatings: true,
                enableDisputes: true,
                enableContracts: true,
                enableTimesheets: true,
                enableReports: true,
                enableAnalytics: true,
                enableExport: true,
                enableImport: true,
                enableApi: true,
                enableWebhooks: false
            }
        };

        this.settings = { ...this.defaultSettings };
    }

    // Initialize settings file
    async initialize() {
        try {
            // Ensure data directory exists
            const dataDir = path.join(__dirname, '../data');
            try {
                await fs.access(dataDir);
            } catch {
                await fs.mkdir(dataDir, { recursive: true });
            }

            // Try to load existing settings
            try {
                await this.loadSettings();
                console.log('Settings loaded successfully');
            } catch {
                // Create default settings file if it doesn't exist
                await this.saveSettings();
                console.log('Default settings created');
            }
        } catch (error) {
            console.error('Error initializing settings:', error);
        }
    }

    // Load settings from file
    async loadSettings() {
        try {
            const data = await fs.readFile(this.configPath, 'utf8');
            const loadedSettings = JSON.parse(data);
            
            // Merge with defaults to ensure all properties exist
            this.settings = this.mergeDeep(this.defaultSettings, loadedSettings);
            return this.settings;
        } catch (error) {
            throw new Error(`Failed to load settings: ${error.message}`);
        }
    }

    // Save settings to file
    async saveSettings() {
        try {
            await fs.writeFile(
                this.configPath,
                JSON.stringify(this.settings, null, 2),
                'utf8'
            );
            return true;
        } catch (error) {
            throw new Error(`Failed to save settings: ${error.message}`);
        }
    }

    // Get all settings
    getAll() {
        return this.settings;
    }

    // Get setting by path (e.g., 'general.siteName')
    get(path) {
        return path.split('.').reduce((obj, key) => obj?.[key], this.settings);
    }

    // Update setting by path
    async set(path, value) {
        const keys = path.split('.');
        const lastKey = keys.pop();
        const target = keys.reduce((obj, key) => {
            if (!obj[key]) obj[key] = {};
            return obj[key];
        }, this.settings);
        
        target[lastKey] = value;
        await this.saveSettings();
        return true;
    }

    // Update multiple settings
    async update(updates) {
        for (const [path, value] of Object.entries(updates)) {
            await this.set(path, value);
        }
        return true;
    }

    // Reset to defaults
    async reset() {
        this.settings = { ...this.defaultSettings };
        await this.saveSettings();
        return this.settings;
    }

    // Reset specific section to default
    async resetSection(section) {
        if (this.defaultSettings[section]) {
            this.settings[section] = { ...this.defaultSettings[section] };
            await this.saveSettings();
            return this.settings[section];
        }
        throw new Error(`Section '${section}' not found`);
    }

    // Deep merge utility
    mergeDeep(target, source) {
        const output = { ...target };
        for (const key in source) {
            if (source[key] instanceof Object && key in target) {
                output[key] = this.mergeDeep(target[key], source[key]);
            } else {
                output[key] = source[key];
            }
        }
        return output;
    }

    // Validate settings
    validate() {
        const errors = [];

        // General validation
        if (!this.settings.general.siteName) {
            errors.push('Site name is required');
        }

        // Auth validation
        if (this.settings.auth.passwordMinLength < 6) {
            errors.push('Password minimum length must be at least 6 characters');
        }

        // Payment validation
        if (this.settings.payments.serviceFee < 0 || this.settings.payments.serviceFee > 1) {
            errors.push('Service fee must be between 0 and 1');
        }

        // Security validation
        if (this.settings.security.sessionSecret === '') {
            errors.push('Session secret is required for production');
        }

        return {
            valid: errors.length === 0,
            errors
        };
    }

    // Get environment-specific settings
    getEnvironmentConfig(env = process.env.NODE_ENV || 'development') {
        const envConfigs = {
            development: {
                debug: true,
                logLevel: 'debug',
                rateLimiting: false
            },
            staging: {
                debug: true,
                logLevel: 'info',
                rateLimiting: true
            },
            production: {
                debug: false,
                logLevel: 'error',
                rateLimiting: true
            }
        };

        return { ...this.settings, ...envConfigs[env] };
    }

    // Export settings
    export() {
        return {
            settings: this.settings,
            exportedAt: new Date().toISOString(),
            version: '1.0.0'
        };
    }

    // Import settings
    async import(importedData) {
        try {
            if (!importedData.settings) {
                throw new Error('Invalid settings format');
            }

            // Validate imported data
            this.settings = this.mergeDeep(this.defaultSettings, importedData.settings);
            await this.saveSettings();
            return true;
        } catch (error) {
            throw new Error(`Failed to import settings: ${error.message}`);
        }
    }

    // Get formatted currency
    formatCurrency(amount) {
        const { currencySymbol, currency } = this.settings.payments;
        return `${currencySymbol}${amount.toFixed(2)} ${currency}`;
    }

    // Check if feature is enabled
    isFeatureEnabled(feature) {
        return this.settings.features[feature] || false;
    }

    // Get auth settings for frontend
    getPublicAuthSettings() {
        return {
            allowRegistration: this.settings.auth.allowRegistration,
            requireEmailVerification: this.settings.auth.requireEmailVerification,
            passwordMinLength: this.settings.auth.passwordMinLength,
            passwordRequireUppercase: this.settings.auth.passwordRequireUppercase,
            passwordRequireLowercase: this.settings.auth.passwordRequireLowercase,
            passwordRequireNumbers: this.settings.auth.passwordRequireNumbers,
            passwordRequireSpecial: this.settings.auth.passwordRequireSpecial,
            twoFactorAuth: this.settings.auth.twoFactorAuth,
            oauthEnabled: this.settings.auth.oauthEnabled
        };
    }

    // Get public settings (safe for frontend)
    getPublicSettings() {
        return {
            siteName: this.settings.general.siteName,
            theme: this.settings.theme,
            features: this.settings.features,
            currency: {
                symbol: this.settings.payments.currencySymbol,
                code: this.settings.payments.currency
            },
            seo: {
                title: this.settings.seo.metaTitle,
                description: this.settings.seo.metaDescription,
                keywords: this.settings.seo.metaKeywords
            },
            jobs: {
                categories: this.settings.jobs.jobCategories,
                types: this.settings.jobs.jobTypes,
                requiredFields: this.settings.jobs.requiredJobFields
            },
            auth: this.getPublicAuthSettings()
        };
    }
}

// Create and export singleton instance
const settings = new Settings();

// Initialize settings on module load
settings.initialize().catch(console.error);

module.exports = settings;