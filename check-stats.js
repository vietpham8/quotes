const puppeteer = require('puppeteer');

(async () => {
  console.log('📊 Checking quote statistics...');

  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: { width: 1400, height: 900 },
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  try {
    await page.goto('http://localhost:8080', { waitUntil: 'networkidle0' });
    console.log('✅ Page loaded');

    // Wait for page to load
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Open admin modal
    await page.evaluate(() => {
      const adminBtn = document.querySelector('[onclick*="openAdmin"]');
      if (adminBtn) adminBtn.click();
    });

    await new Promise(resolve => setTimeout(resolve, 1000));

    // Go to export tab to see statistics
    await page.evaluate(() => {
      const exportTab = document.querySelector('[onclick*="export"]');
      if (exportTab) exportTab.click();
    });

    await new Promise(resolve => setTimeout(resolve, 1000));

    // Get statistics from the page
    const stats = await page.evaluate(() => {
      const statsDisplay = document.getElementById('statsDisplay');
      return statsDisplay ? statsDisplay.textContent : 'Stats not found';
    });

    console.log('📈 Current Statistics:');
    console.log(stats);

    // Also get detailed breakdown by checking the database directly
    const detailedStats = await page.evaluate(() => {
      if (typeof QuotesDatabase !== 'undefined') {
        const stats = QuotesDatabase.getStatistics();
        return {
          totalQuotes: stats.totalQuotes,
          totalCategories: stats.totalCategories,
          categoryBreakdown: stats.categoryStats
        };
      }
      return null;
    });

    if (detailedStats) {
      console.log('\n🔍 Detailed Statistics:');
      console.log(`Total Quotes: ${detailedStats.totalQuotes}`);
      console.log(`Total Categories: ${detailedStats.totalCategories}`);
      console.log('\n📂 Category Breakdown:');

      for (const [key, data] of Object.entries(detailedStats.categoryBreakdown)) {
        console.log(`  ${data.icon} ${data.name}: ${data.count} quotes`);
      }
    }

    // Take screenshot
    await page.screenshot({
      path: 'current-statistics.png',
      clip: { x: 0, y: 0, width: 1400, height: 900 }
    });

    console.log('\n📸 Screenshot saved: current-statistics.png');

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await browser.close();
    console.log('🔚 Statistics check completed');
  }
})();