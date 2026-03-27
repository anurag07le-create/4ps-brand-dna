
// Central Configuration for External Services

// Google Sheets Configuration
export const SHEET_CONFIG = {
    SPREADSHEET_ID: '16VZ3stB2KVzw8xJH8ym3oXwIZ-_3P_PQdRslHJM7rg4',

    // Worksheet GIDs
    CAMPAIGN_IDEAS_GID: '385062817',
    CREATIVES_GID: '113113531',
    ANIMATED_CREATIVES_GID: '322601545',
    CUSTOM_CREATIVES_GID: '1646027813', // Updated to new sheet

    // Other Sheets (if any)
    MARKET_INTELLIGENCE_ID: '1trmuPKla4JjrNEJbj0_Ll2uXpbws0g2e7FhXa4rUdDU',
    MARKET_INTELLIGENCE_GID: '454926026',

    // Tally Agent
    TALLY_AGENT_SPREADSHEET_ID: '16VZ3stB2KVzw8xJH8ym3oXwIZ-_3P_PQdRslHJM7rg4',
    TALLY_AGENT_GID: '73890494',
};

// Webhook URLs
export const WEBHOOKS = {
    // Brand DNA Generation
    GENERATE_DNA_URL: 'https://studio.pucho.ai/api/v1/webhooks/MDfMbf2Uvd3o2MqUF3V3O',
    GENERATE_DNA_PDF: 'https://studio.pucho.ai/api/v1/webhooks/Wj5VCKnXylQvYbvAA2BtN',

    // Campaign Ideas
    BRAINSTORM_CAMPAIGN: 'https://studio.pucho.ai/api/v1/webhooks/XZ1MdHpLtHtC7UmQ9njDL',

    // Creative Generation
    GENERATE_CREATIVES: 'https://studio.pucho.ai/api/v1/webhooks/toEEaGr4z2HimtOatj4A0',
    CUSTOM_CREATIVES: 'https://studio.pucho.ai/api/v1/webhooks/JpzWpdhqfDYjOwy8rGI1y', // Also used for Refine
    ANIMATE_CREATIVES: 'https://studio.pucho.ai/api/v1/webhooks/PWGXbOrfXebCIGeut7lvX',

    // Other Tools
    COMPETITOR_ANALYSIS: 'https://studio.pucho.ai/api/v1/webhooks/competitor-analysis', // Placeholder/Verify
    AUDIO_TRANSCRIPTION: 'https://studio.pucho.ai/api/v1/webhooks/audio-transcription', // Placeholder/Verify
    MOM_SUMMARY: 'https://studio.pucho.ai/api/v1/webhooks/mom-summary', // Placeholder/Verify
};

export default { SHEET_CONFIG, WEBHOOKS };
