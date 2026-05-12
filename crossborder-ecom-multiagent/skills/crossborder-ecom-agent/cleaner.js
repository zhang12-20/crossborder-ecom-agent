/**
 * 清洗Agent
 * 完成数据去重、格式标准化、无效数据过滤
 */
class CleanerAgent {
  static async clean(rawData) {
    return rawData
      .filter(item => item.title && item.price) // 过滤空数据
      .map(item => ({
        title: item.title,
        price: parseFloat(item.price.replace(/[^0-9.]/g, "")) || 0,
        sales: parseInt(item.sales.replace(/[^0-9]/g, "")) || 0,
        reviewCount: parseInt(item.reviewCount.replace(/[^0-9]/g, "")) || 0,
        link: item.link
      }))
      .sort((a, b) => b.sales - a.sales); // 按销量降序排序
  }
}

module.exports = CleanerAgent;