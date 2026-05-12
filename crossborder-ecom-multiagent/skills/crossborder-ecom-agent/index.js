/**
 * 主调度Agent
 * 跨境电商多Agent系统入口，负责调度4个子Agent协同工作
 * 纯开源源码，适配OpenClaw技能规范
 */
const CollectorAgent = require('./collector');
const CleanerAgent = require('./cleaner');
const AnalyzerAgent = require('./analyzer');
const MonitorAgent = require('./monitor');

async function runCrossborderAgent(params) {
  const { platform = "tiktok", keyword, region = "us", monitorInterval = 3600 } = params;
  console.log(`[主调度Agent] 启动${platform}平台${keyword}竞品多Agent分析`);

  // 1. 采集Agent：获取原始竞品数据
  const rawData = await CollectorAgent.collect({ platform, keyword, region });
  // 2. 清洗Agent：结构化处理脏数据
  const cleanData = await CleanerAgent.clean(rawData);
  // 3. 推理Agent：长链深度选品&竞品分析
  const analysisResult = await AnalyzerAgent.analyze(cleanData);
  // 4. 监控Agent：开启竞品实时监控
  await MonitorAgent.startMonitor({ cleanData, analysisResult, interval: monitorInterval });

  return {
    rawData,
    cleanData,
    analysisResult,
    monitorStatus: "running"
  };
}

module.exports = { runCrossborderAgent };