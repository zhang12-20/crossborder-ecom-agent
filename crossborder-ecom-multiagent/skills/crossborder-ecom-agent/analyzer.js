/**
 * 选品推理Agent（核心长链推理模块）
 * 实现市场分析、爆款筛选、竞品优劣势、选品策略输出
 */
class AnalyzerAgent {
  static async analyze(cleanData) {
    if (cleanData.length === 0) return { tip: "无有效竞品数据" };

    // 长链推理1：计算市场均价、销量分布
    const priceList = cleanData.map(i => i.price);
    const salesList = cleanData.map(i => i.sales);
    const avgPrice = priceList.reduce((a, b) => a + b, 0) / priceList.length;
    const hotGoods = cleanData.filter(i => i.sales > Math.max(...salesList) * 0.6);

    // 长链推理2：竞品分层、风险分析
    const competitorAnalysis = hotGoods.map(item => ({
      title: item.title,
      priceLevel: item.price < avgPrice ? "低价竞品" : "高价竞品",
      salesLevel: item.sales > 5000 ? "头部爆款" : "潜力款",
      risk: item.reviewCount < 100 ? "评价少，市场风险较高" : "市场认可度高"
    }));

    // 长链推理3：输出选品切入建议
    const suggest = `市场均价${avgPrice.toFixed(2)}，优先选择价格${(avgPrice*0.8).toFixed(2)}~${(avgPrice*1.2).toFixed(2)}、销量3000+的产品切入`;

    return {
      marketOverview: { avgPrice, totalCompetitor: cleanData.length },
      hotCompetitor: competitorAnalysis,
      selectSuggest: suggest
    };
  }
}

module.exports = AnalyzerAgent;