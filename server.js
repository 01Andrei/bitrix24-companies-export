const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

// Загружаем переменные окружения
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const WEBHOOK_URL = process.env.BITRIX_WEBHOOK_URL;
const PORT = process.env.PORT || 3000;

app.get('/api/companies', async (req, res) => {
  try {
    if (!WEBHOOK_URL) {
      return res.status(500).json({
        success: false,
        error: 'Webhook URL not configured. Please set BITRIX_WEBHOOK_URL in .env file'
      });
    }

    let allCompanies = [];
    let start = 0;
    
    while (true) {
      const response = await axios.get(`${WEBHOOK_URL}crm.company.list`, {
        params: {
          start: start,
          select: ['ID', 'TITLE', 'PHONE', 'EMAIL']
        }
      });
      
      const companies = response.data.result;
      allCompanies = allCompanies.concat(companies);
      
      if (companies.length < 50) break;
      start += 50;
      if (allCompanies.length >= 10000) break;
    }
    
    res.json({
      success: true,
      total: allCompanies.length,
      companies: allCompanies.slice(0, 10000)
    });
    
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
