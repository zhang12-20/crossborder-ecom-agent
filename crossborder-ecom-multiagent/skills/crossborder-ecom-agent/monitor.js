/**
 * 监控Agent
 * 定时巡检竞品价格、销量变动，输出异常告警
 */
const CollectorAgent = require('./collector');

class MonitorAgent {
  static async startMonitor({ cleanData, analysisResult, interval }) {
    setInterval(async () => {
      console.log("[监控Agent] 执行竞品定时巡检");
      const newData = await CollectorAgent.collect(analysisResult);
      const newClean = await CleanerAgent.clean(newData);

      // 对比新旧数据，价格变动告警
      newClean.forEach(newItem => {
        const oldItem = cleanData.find(o => o.title === newItem.title);
        if (oldItem && newItem.price !== oldItem.price) {
          console.warn(`[告警] 竞品${newItem.title}价格变动：${oldItem.price} → ${newItem.price}`);
        }
      });
    }, interval * 1000);
  }
}

module.exports = MonitorAgent;