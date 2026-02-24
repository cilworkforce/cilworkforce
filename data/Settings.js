// createSettings.js - Run this once to create the initial settings file
const fs = require('fs').promises;
const path = require('path');
const settings = require('./models/settings');

async function initializeSettings() {
    try {
        // Ensure data directory exists
        const dataDir = path.join(__dirname, 'data');
        try {
            await fs.access(dataDir);
        } catch {
            await fs.mkdir(dataDir, { recursive: true });
            console.log('Created data directory');
        }

        // Settings will be automatically created by the Settings class
        console.log('Settings initialized successfully');
        console.log('Settings file location:', path.join(dataDir, 'settings.json'));
        
        // Display some sample settings
        console.log('\nCurrent settings:');
        console.log('- Site Name:', settings.get('general.siteName'));
        console.log('- Currency:', settings.get('payments.currency'));
        console.log('- Service Fee:', settings.get('payments.serviceFee') * 100 + '%');
        console.log('- Features:', Object.keys(settings.get('features')));
        
    } catch (error) {
        console.error('Error initializing settings:', error);
    }
}

initializeSettings();