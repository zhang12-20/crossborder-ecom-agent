/**
 * 采集Agent
 * 负责爬取TikTok Shop/Amazon平台竞品公开数据
 * 纯开源实现，可扩展代理、反爬策略
 */
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));
const cheerio = require('cheerio');

class CollectorAgent {
  static async collect({ platform, keyword, region }) {
    const baseUrl = platform === "amazon"
      ? `https://www.amazon.${region}/s?k=${encodeURIComponent(keyword)}`
      : `https://www.tiktok.com/shop/search?keyword=${encodeURIComponent(keyword)}&region=${region}`;

    try {
      const res = await fetch(baseUrl, {
        headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" }
      });
      const html = await res.text();
      const $ = cheerio.load(html);
      const goodsList = [];

      // 商品信息解析（可根据实际页面迭代选择器）
      $('div[class*="product-item"]').each((i, el) => {
        goodsList.push({
          title: $(el).find('h3').text().trim(),
          price: $(el).find('[class*="price"]').text().trim(),
          sales: $(el).find('[class*="sales"]').text().trim() || "0",
          reviewCount: $(el).find('[class*="review"]').text().trim() || "0",
          link: $(el).find('a').attr('href')
        });
      });

      return goodsList;
    } catch (err) {
      console.error("[采集Agent] 爬取异常", err);
      return [];
    }
  }
}

module.exports = CollectorAgent;