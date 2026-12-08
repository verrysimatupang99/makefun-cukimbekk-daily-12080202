const SCHEDULE_AND_UNIVERSE =
  '05:40 UTC Airflow日批+15m轻扫价/深度/事件：按7日DEX量选SOL+前20 SPL。';

const INGEST =
  '①Pyth Hermes+Jupiter Quote($10k/$100k)供价/滑点/深度；Helius增强交易+Arkham供DEX量、活跃钱包、交易所/鲸鱼流；Drift供资金费率/OI；CryptoPanic供新闻情绪。';

const VALIDATION_AND_RESILIENCE =
  '②验schema；slot lag>120、源龄>10m或Pyth/Jupiter价差>0.35%即隔离。令牌桶8rps、$8/日，指数退避重试3次；关键源失败=>不行动+值班告警，情绪源失败仅降权。';

const FEATURES_AND_MODEL =
  '③pandas把收益/量/深度/资金流/衍生品/情绪转28d z。GPT-5-mini只抽取事件+情绪[-2,2]并引URL，不改信号。';

const DECISION_RULES =
  '24h候选=|收益z|≥2、量z≥2、深度-25%、|鲸鱼净流|>$250k、|资金费率|>0.05%/8h或|情绪z|≥2；价格/链上/衍生品/情绪至少两类互证才行动，单源尖峰只入日报；攻击/宕机双源才发PagerDuty。';

const ALERTING =
  '④发JSON{资产,格局,证据,失效}，证据须带tx/URL。两类发Slack #sol-research；三类或深度-40%发PagerDuty。Redis按资产+根因去重24h，z+1才升级。';

const REVIEW_LOOP =
  '06:05日报复盘昨日命中/误报；30次24h命中率<40%的规则停用；06:15未跑告警；无触发记不行动。';

export const WORKFLOW_FORMULA = [
  SCHEDULE_AND_UNIVERSE,
  INGEST,
  VALIDATION_AND_RESILIENCE,
  FEATURES_AND_MODEL,
  DECISION_RULES,
  ALERTING,
  REVIEW_LOOP,
].join('');
