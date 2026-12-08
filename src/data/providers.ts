// src/data/providers.ts

export type TierType = 'S' | 'A' | 'B';
export type ArchitectureType =
  | 'IEPL 专线'
  | '全 IPLC 专线'
  | 'IEPL + BGP 专线'
  | 'BGP 多线 + 专线'
  | '全链路专线';

export interface PlanItem {
  name: string;
  trafficGB: number;
  monthlyPrice: number;       // 仅年付套餐时为折合月均，一次性包为一次性总价
  quarterlyPrice?: number;
  semiAnnualPrice?: number;
  annualPrice?: number;
  speedLimit?: string;
  devices?: string;
  isNoExpire?: boolean;
  isAnnualOnly?: boolean;
  note?: string;
}

export interface Provider {
  slug: string;
  name: string;
  tier: TierType;
  foundedYear: number;
  foundedDate: string;
  architecture: ArchitectureType;
  protocols: string[];
  monthlyPrice: number;       // 入门月付 (CNY)
  annualMonthlyAvg: number;   // 年付特惠折合月均 (CNY)
  pricePerGB: number;         // 入门月付每 GB 单价 (CNY)
  score: number;              // 百分制综合得分 (严格控制排序)
  couponCode: string;         // 专属优惠码
  couponDesc: string;         // 优惠说明
  iosCode?: string;           // iOS 识别码
  officialUrl: string;
  pros: string[];
  cons: string[];
  bestFor: string;            // 适用人群（差异化 SEO 字段）
  latencyNote: string;        // 晚高峰表现描述
  unlockNote: string;         // 流媒体与 AI 解锁说明
  pricingNote: string;        // 套餐精算与选购建议
  tags: string[];
  summary: string;
  plans: PlanItem[];
}

export const PROVIDERS: Provider[] = [
  // #1 神行加速
  {
    slug: 'shenxing-jiasu',
    name: '神行加速',
    tier: 'S',
    foundedYear: 2025,
    foundedDate: '2025年9月',
    architecture: 'IEPL 专线',
    protocols: ['VLESS'],
    monthlyPrice: 19.88,
    annualMonthlyAvg: 8.0,
    pricePerGB: 0.199,
    score: 97.5,
    couponCode: 'sx0077',
    couponDesc: '全周期 8 折优惠券',
    iosCode: 'sxjs',
    officialUrl: 'https://wuhan01.shenxingaff.com/#/?code=WUQMrgI8',
    pros: ['IEPL 专线 + VLESS 协议', '年付特惠 ¥96/年（约 ¥8/月）', '不限设备数 · 支持支付宝/微信/USDT', '提供 100G–555G 一次性不限时包'],
    cons: ['成立时间较短（2025年9月）'],
    bestFor: '追求高性价比纯 IEPL 专线、多设备共享且希望灵活选择月付或不限时流量包的主力用户。',
    latencyNote: '晚高峰 20:00–23:00 深港/沪日 IEPL 入口延迟稳定在 35–65ms，单线程测速可达 300Mbps+，丢包率极低。',
    unlockNote: '主流港台日新美节点稳定解锁 Netflix、Disney+、YouTube 4K 及 ChatGPT / Claude。',
    pricingNote: '轻度用户闭眼入 ¥96/年特惠版；主力用户建议用 8 折码 sx0077 入手性价比包或进阶包，折后月均仅 ¥15.9 起。',
    tags: ['iepl', 'cheap', 'under10', 'no-expire', 'ai', 'streaming', 'student', 'hysteria2'],
    summary: '神行加速（2027-12-07核验）提供年付特惠（¥96/年，60GB/月）与多档周期套餐，月付 ¥19.88 起（8折券 sx0077），另设 100GB–555GB 一次性不限时流量包。',
    plans: [
      { name: '神行-年付特惠版', trafficGB: 60, monthlyPrice: 8, annualPrice: 96, devices: '不限设备', isAnnualOnly: true, note: '仅年付，每30天刷新，重置包¥10' },
      { name: '神行·性价比包', trafficGB: 100, monthlyPrice: 19.88, quarterlyPrice: 53.88, semiAnnualPrice: 101.88, annualPrice: 190.88, devices: '不限设备', note: '重置包¥9.88' },
      { name: '神行·基础包', trafficGB: 150, monthlyPrice: 24.88, quarterlyPrice: 67.88, semiAnnualPrice: 126.88, annualPrice: 238.88, devices: '不限设备', note: '重置包¥12' },
      { name: '神行·进阶包', trafficGB: 300, monthlyPrice: 38.88, quarterlyPrice: 104.88, semiAnnualPrice: 198.88, annualPrice: 373.88, devices: '不限设备', note: '重置包¥20' },
      { name: '神行·尊享包', trafficGB: 666, monthlyPrice: 68.88, quarterlyPrice: 185.88, semiAnnualPrice: 351.88, annualPrice: 661.88, devices: '不限设备', note: '重置包¥33' },
      { name: '神行·不限时小包', trafficGB: 100, monthlyPrice: 99, devices: '不限设备', isNoExpire: true, note: '一次性永久有效' },
      { name: '神行·不限时大包', trafficGB: 333, monthlyPrice: 298, devices: '不限设备', isNoExpire: true, note: '一次性永久有效' },
      { name: '神行·不限时至尊包', trafficGB: 555, monthlyPrice: 489, devices: '不限设备', isNoExpire: true, note: '一次性永久有效' },
    ],
  },

  // #2 大佬云
  {
    slug: 'dalaoyun',
    name: '大佬云',
    tier: 'S',
    foundedYear: 2024,
    foundedDate: '2024年7月',
    architecture: 'IEPL 专线',
    protocols: ['VLESS'],
    monthlyPrice: 19.99,
    annualMonthlyAvg: 8.0,
    pricePerGB: 0.200,
    score: 96.4,
    couponCode: 'dly88',
    couponDesc: '8 折优惠券（限月付）',
    iosCode: 'dly',
    officialUrl: 'https://fugui0077.dalaoyunaff.com/#/?code=Wpfk4XD5',
    pros: ['IEPL 专线稳定运营', '年付活动包仅 ¥96/年（60GB/月）', '自研客户端 + 通用订阅不限设备', '提供 200G/500G 不限时随心包'],
    cons: ['8 折优惠券仅限月付套餐'],
    bestFor: '看重 2024 年起稳健运营口碑、需要全平台自研客户端一键上手的日常办公与 AI 研发人群。',
    latencyNote: '晚高峰三网入口均衡，港日节点延迟约 38–70ms，长时间 SSH / 视频会议连接无明显断流。',
    unlockNote: '亚太与欧美主力落地支持 ChatGPT、Gemini 及主流流媒体非自制剧解锁。',
    pricingNote: '月付首推配合优惠券 dly88（8折）体验财云·福利版或初云·进阶版；低频用户直接选 ¥96/年活动包最划算。',
    tags: ['iepl', 'cheap', 'under10', 'no-expire', 'ai', 'streaming', 'student', 'hysteria2'],
    summary: '大佬云（2027-12-07核验）支持年付活动包（¥96/年，60GB/月）及月付 ¥19.99 起多档套餐（8折券 dly88 限月付），并提供 200GB/500GB 不限时随心包。',
    plans: [
      { name: '年付活动包', trafficGB: 60, monthlyPrice: 8, annualPrice: 96, devices: '不限设备', isAnnualOnly: true, note: '仅年付，每30天重置' },
      { name: '财云·福利版', trafficGB: 100, monthlyPrice: 19.99, quarterlyPrice: 53.99, semiAnnualPrice: 99.99, annualPrice: 188.99, devices: '不限设备' },
      { name: '初云·进阶版', trafficGB: 150, monthlyPrice: 25, quarterlyPrice: 68, semiAnnualPrice: 128, annualPrice: 238, devices: '不限设备' },
      { name: '凌云·基础版', trafficGB: 300, monthlyPrice: 43, quarterlyPrice: 123, semiAnnualPrice: 228, annualPrice: 408, devices: '不限设备' },
      { name: '御云·高级版', trafficGB: 600, monthlyPrice: 73, quarterlyPrice: 210, semiAnnualPrice: 388, annualPrice: 696, devices: '不限设备' },
      { name: '闲云·随心包', trafficGB: 200, monthlyPrice: 268, devices: '不限设备', isNoExpire: true, note: '不限时，用完即止' },
      { name: '悠云·长享包', trafficGB: 500, monthlyPrice: 498, devices: '不限设备', isNoExpire: true, note: '不限时，用完即止' },
    ],
  },

  // #3 榴莲云
  {
    slug: 'liulianyun',
    name: '榴莲云',
    tier: 'S',
    foundedYear: 2024,
    foundedDate: '2024年11月',
    architecture: 'IEPL 专线',
    protocols: ['通用订阅'],
    monthlyPrice: 24.0,
    annualMonthlyAvg: 8.0,
    pricePerGB: 0.171,
    score: 94.8,
    couponCode: 'll88',
    couponDesc: '8 折优惠券',
    iosCode: 'lly',
    officialUrl: 'https://zyrrz.liulianyunaff.com/#/?code=Y6A1M1MN',
    pros: ['IEPL 专线不限设备数', '金枕小包年付特惠 ¥96/年', '月付起步即享 140GB 大流量', '提供 100G/500G 终身不限时包'],
    cons: ['底层协议未统一公开披露'],
    bestFor: '每月流量消耗在 140GB–420GB 之间、偏好大带宽看 4K 视频与多设备共享的进阶用户。',
    latencyNote: '晚高峰 4K 流媒体缓冲快，港新日专线节点吞吐稳定，高峰时段无明显限速感。',
    unlockNote: '全区流媒体（Netflix/Disney+/HBO）与主流 AI 服务均提供专用落地分流。',
    pricingNote: '全周期可用 8 折码 ll88，小榴莲（140G）折后仅 ¥19.2/月，单 GB 成本在纯 IEPL 梯队中极具优势。',
    tags: ['iepl', 'under10', 'no-expire', 'streaming', 'ai'],
    summary: '榴莲云（2027-12-07核验）含金枕小包年付特惠（¥96/年，60GB/月）与 140GB–800GB 月付套餐（月付 ¥24 起，8折券 ll88），另有 100GB/500GB 终身不限时包。',
    plans: [
      { name: '金枕小包·年付特惠版', trafficGB: 60, monthlyPrice: 8, annualPrice: 96, devices: '不限设备', isAnnualOnly: true },
      { name: '小榴莲', trafficGB: 140, monthlyPrice: 24, quarterlyPrice: 65, semiAnnualPrice: 122, annualPrice: 230, devices: '不限设备' },
      { name: '好榴莲', trafficGB: 260, monthlyPrice: 40, quarterlyPrice: 108, semiAnnualPrice: 204, annualPrice: 384, devices: '不限设备' },
      { name: '猫山王', trafficGB: 420, monthlyPrice: 60, quarterlyPrice: 162, semiAnnualPrice: 306, annualPrice: 576, devices: '不限设备' },
      { name: '大黑刺', trafficGB: 800, monthlyPrice: 100, quarterlyPrice: 270, semiAnnualPrice: 510, annualPrice: 960, devices: '不限设备' },
      { name: '防腐小榴莲', trafficGB: 100, monthlyPrice: 99, devices: '不限设备', isNoExpire: true, note: '终身不限时' },
      { name: '防腐大榴莲', trafficGB: 500, monthlyPrice: 498, devices: '不限设备', isNoExpire: true, note: '终身不限时' },
    ],
  },

  // #4 闪电鼠
  {
    slug: 'shandianshu',
    name: '闪电鼠',
    tier: 'A',
    foundedYear: 2024,
    foundedDate: '2024年8月',
    architecture: 'IEPL 专线',
    protocols: ['VLESS', 'Shadowsocks'],
    monthlyPrice: 19.88,
    annualMonthlyAvg: 8.0,
    pricePerGB: 0.199,
    score: 94.5,
    couponCode: 'sd88',
    couponDesc: '8 折优惠券（仅限月付）',
    iosCode: 'sds',
    officialUrl: 'https://fugui0077.shandianshuaff.com/#/?code=KSByEAn9',
    pros: ['IEPL 专线 + 双协议兼容', '¥96/年 限时钜惠小包', '不限设备数 · 支持自研客户端', '200G/500G 专线独享不限时包'],
    cons: ['8 折优惠券仅限月付'],
    bestFor: '同时拥有老旧客户端与新版内核设备、需要 VLESS + Shadowsocks 双协议冗余的稳健型用户。',
    latencyNote: '晚高峰双协议切换灵活，主力香港与日本 IEPL 节点丢包率控制在 0.5% 以内。',
    unlockNote: '支持主流海外流媒体与 AI 对话工具，节点标注清晰，切换便捷。',
    pricingNote: '月付叠加 sd88 优惠券折后 ¥15.9 起；若作长期备用，¥198 的 200G 专线独享不限时包性价比突出。',
    tags: ['iepl', 'cheap', 'under10', 'no-expire', 'streaming', 'student', 'hysteria2'],
    summary: '闪电鼠（2027-12-07核验）提供 ¥96/年 限时钜惠小包与 ¥19.88 起月付套餐（8折券 sd88 仅限月付），每 30 天重置，另有 200GB/500GB 一次性不限时流量包。',
    plans: [
      { name: '限时钜惠小包', trafficGB: 60, monthlyPrice: 8, annualPrice: 96, devices: '不限设备', isAnnualOnly: true },
      { name: '闪电鼠·性价版', trafficGB: 100, monthlyPrice: 19.88, quarterlyPrice: 54, semiAnnualPrice: 101, annualPrice: 188, devices: '不限设备' },
      { name: '闪电鼠·进阶版', trafficGB: 150, monthlyPrice: 24.88, quarterlyPrice: 67, semiAnnualPrice: 127, annualPrice: 238, devices: '不限设备' },
      { name: '闪电鼠·疾速版', trafficGB: 250, monthlyPrice: 38.88, quarterlyPrice: 108, semiAnnualPrice: 204, annualPrice: 384, devices: '不限设备' },
      { name: '闪电鼠·雷霆版', trafficGB: 500, monthlyPrice: 68.88, quarterlyPrice: 189, semiAnnualPrice: 357, annualPrice: 672, devices: '不限设备' },
      { name: '闪电鼠·专线独享 200G', trafficGB: 200, monthlyPrice: 198, devices: '不限设备', isNoExpire: true },
      { name: '闪电鼠·专线独享 500G', trafficGB: 500, monthlyPrice: 468, devices: '不限设备', isNoExpire: true },
    ],
  },

  // #5 环球梯
  {
    slug: 'huanqiuti',
    name: '环球梯',
    tier: 'A',
    foundedYear: 2025,
    foundedDate: '2025年1月',
    architecture: 'IEPL 专线',
    protocols: ['VLESS'],
    monthlyPrice: 19.0,
    annualMonthlyAvg: 8.0,
    pricePerGB: 0.173,
    score: 94.3,
    couponCode: 'HQ66',
    couponDesc: '8 折优惠券',
    iosCode: 'hqt',
    officialUrl: 'https://fugui0077.huanqiutiaff.com/#/?code=rJyQn4xG',
    pros: ['套餐梯度最全（60G–1.2TB）', '30GB 永久备用包仅 ¥39', '月付 ¥19 起含 110GB 流量', '不限设备数 · 支持支付宝/微信/USDT'],
    cons: ['80G/400G 按量包为 365 天有效期'],
    bestFor: '需要极细颗粒度流量档位（从 30G 永久备用包到 1.2TB 极客大流量）的全场景用户。',
    latencyNote: '晚高峰深港/沪日专线负载调度均衡，大流量持续下载与视频推流均能保持高带宽。',
    unlockNote: '完整覆盖 ChatGPT、Claude 及港台日美流媒体解锁，适合科研与跨境办公。',
    pricingNote: '配合 8 折码 HQ66，环球轻享（110G）折后 ¥15.2/月；应急备用强烈推荐 ¥39 的 30G 永久备用包。',
    tags: ['iepl', 'cheap', 'under10', 'no-expire', 'backup', 'student', 'ai', 'emby', 'hysteria2'],
    summary: '环球梯（2027-12-07核验）覆盖 ¥96/年 学生套餐至 1.2TB 极客版（月付 ¥19 起，8折券 HQ66），并提供 30GB 永久备用包及 80GB/400GB/1TB 按量流量包。',
    plans: [
      { name: '环球学生套餐', trafficGB: 60, monthlyPrice: 8, annualPrice: 96, devices: '不限设备', isAnnualOnly: true },
      { name: '环球轻享', trafficGB: 110, monthlyPrice: 19, quarterlyPrice: 54, semiAnnualPrice: 102, annualPrice: 188, devices: '不限设备' },
      { name: '环球畅享', trafficGB: 200, monthlyPrice: 29, quarterlyPrice: 82, semiAnnualPrice: 156, annualPrice: 288, devices: '不限设备' },
      { name: '环球畅游', trafficGB: 280, monthlyPrice: 39, quarterlyPrice: 111, semiAnnualPrice: 210, annualPrice: 378, devices: '不限设备' },
      { name: '环球进阶', trafficGB: 420, monthlyPrice: 52, quarterlyPrice: 148, semiAnnualPrice: 280, annualPrice: 508, devices: '不限设备' },
      { name: '环球尊享', trafficGB: 600, monthlyPrice: 69, quarterlyPrice: 196, semiAnnualPrice: 372, annualPrice: 678, devices: '不限设备' },
      { name: '环球极客', trafficGB: 1200, monthlyPrice: 128, quarterlyPrice: 365, semiAnnualPrice: 690, annualPrice: 1250, devices: '不限设备' },
      { name: '环球备用包', trafficGB: 30, monthlyPrice: 39, devices: '不限设备', isNoExpire: true, note: '永久有效' },
      { name: '环球随行包', trafficGB: 80, monthlyPrice: 86, devices: '不限设备', isNoExpire: true, note: '365天内有效' },
      { name: '环球灵活包', trafficGB: 400, monthlyPrice: 299, devices: '不限设备', isNoExpire: true, note: '365天内有效' },
      { name: '环球海量包', trafficGB: 1000, monthlyPrice: 688, devices: '不限设备', isNoExpire: true, note: '长效不限时' },
    ],
  },

  // #6 云界线
  {
    slug: 'yunjiexian',
    name: '云界线',
    tier: 'A',
    foundedYear: 2024,
    foundedDate: '2024年4月',
    architecture: 'IEPL 专线',
    protocols: ['VLESS'],
    monthlyPrice: 19.88,
    annualMonthlyAvg: 8.0,
    pricePerGB: 0.199,
    score: 94.1,
    couponCode: 'yjx888',
    couponDesc: '8 折优惠券',
    iosCode: 'yjx',
    officialUrl: 'https://fugui0077.yunjiexianaff.com/#/?code=FVkiFyAx',
    pros: ['提供 4 档一次性不限时流量包（50G起）', '¥48.88 即可入手 50G 永久备用包', 'IEPL 专线不限设备数', '自研客户端 + 通用订阅全兼容'],
    cons: ['大流量档位最高 520GB/月'],
    bestFor: '高频使用不限时按量包、或希望以 ¥50 以内门槛常备一条高品质 IEPL 备用线路的用户。',
    latencyNote: '2024年4月稳定运营至今，晚高峰延迟波动小，亚太主力节点响应迅速。',
    unlockNote: '日常流媒体观影、GitHub 加速与 AI 工具访问均表现稳定。',
    pricingNote: '全周期可用 8 折码 yjx888；低频用户首选 ¥48.88/50G 或 ¥98.88/100G 永久不限时包，用完即止无月租压力。',
    tags: ['iepl', 'cheap', 'under10', 'no-expire', 'backup', 'student', 'hysteria2'],
    summary: '云界线（2027-12-07核验）提供年付特惠（¥96/年，60GB/月）与 ¥19.88 起周期套餐（8折券 yjx888），以及 50GB/100GB/200GB/500GB 四档一次性不限时流量包。',
    plans: [
      { name: '云界线-年付特惠版', trafficGB: 60, monthlyPrice: 8, annualPrice: 96, devices: '不限设备', isAnnualOnly: true },
      { name: '云界线·性价包', trafficGB: 100, monthlyPrice: 19.88, quarterlyPrice: 52, semiAnnualPrice: 108, annualPrice: 212, devices: '不限设备' },
      { name: '云界线·基础包', trafficGB: 150, monthlyPrice: 24.88, quarterlyPrice: 66, semiAnnualPrice: 138, annualPrice: 268, devices: '不限设备' },
      { name: '云界线·进阶包', trafficGB: 300, monthlyPrice: 38.88, quarterlyPrice: 108, semiAnnualPrice: 216, annualPrice: 384, devices: '不限设备' },
      { name: '云界线·旗舰包', trafficGB: 520, monthlyPrice: 68.88, quarterlyPrice: 190, semiAnnualPrice: 364, annualPrice: 678, devices: '不限设备' },
      { name: '云界线-50G不限时', trafficGB: 50, monthlyPrice: 48.88, devices: '不限设备', isNoExpire: true },
      { name: '云界线-100G不限时', trafficGB: 100, monthlyPrice: 98.88, devices: '不限设备', isNoExpire: true },
      { name: '云界线-200G一次性', trafficGB: 200, monthlyPrice: 199, devices: '不限设备', isNoExpire: true },
      { name: '云界线-尊享不限时 500G', trafficGB: 500, monthlyPrice: 499, devices: '不限设备', isNoExpire: true },
    ],
  },

  // #7 极连云
  {
    slug: 'jilianyun',
    name: '极连云',
    tier: 'A',
    foundedYear: 2024,
    foundedDate: '2024年10月',
    architecture: '全 IPLC 专线',
    protocols: ['Trojan', 'Shadowsocks'],
    monthlyPrice: 25.0,
    annualMonthlyAvg: 9.0,
    pricePerGB: 0.160,
    score: 93.2,
    couponCode: '',
    couponDesc: '官网实时活动（全节点 x1 倍率）',
    officialUrl: 'https://haozevpn.jlyvipaff.com/#/?code=hoh0D6cM',
    pros: ['全 IPLC 专线接入，最高 2.5Gbps 速率', '全节点 x1 倍率且不限同时在线设备', '原生 IP 解锁流媒体、ChatGPT 与 TikTok', '支持 Trojan + Shadowsocks 经典协议'],
    cons: ['官网套餐需登录后查看实时档位'],
    bestFor: '对带宽上限（最高 2.5Gbps）和全 IPLC 纯专线低延迟有硬性要求的重度影音、跨境电商与 TikTok 运营者。',
    latencyNote: '全 IPLC 独享通道在晚高峰几乎零拥堵，跨国大文件传输与 4K/8K 原盘播放流畅。',
    unlockNote: '原生 IP 落地质量高，全面支持 TikTok、ChatGPT、Netflix 与 Disney+。',
    pricingNote: '全节点统一 1x 计费倍率不虚标流量，建议注册后优先查看季付/年付实时优惠档位。',
    tags: ['iplc', 'iepl', 'trojan', 'ai', 'streaming'],
    summary: '极连云（2027-12-07核验）全 IPLC 专线接入，最高提供 2.5Gbps 速率，全节点 x1 倍率且不限同时使用客户端数量，原生 IP 解锁各大流媒体及 ChatGPT、TikTok。',
    plans: [
      { name: '极连云·官网实时标准版', trafficGB: 150, monthlyPrice: 25, speedLimit: '2.5Gbps', devices: '不限设备', note: '以官网实时档位为准' },
    ],
  },

  // #8 光速云
  {
    slug: 'guangsuyun',
    name: '光速云',
    tier: 'A',
    foundedYear: 2025,
    foundedDate: '2025年3月',
    architecture: 'IEPL 专线',
    protocols: ['Trojan', 'Shadowsocks', 'VLESS'],
    monthlyPrice: 25.0,
    annualMonthlyAvg: 8.25,
    pricePerGB: 0.149,
    score: 92.8,
    couponCode: '',
    couponDesc: '全节点 x1 倍率 · 147 永久包不打折',
    officialUrl: 'https://j98j.gsyvipaff.com/#/?code=9506F5Sq',
    pros: ['致敬斯诺克147永久C套餐：¥147/247GB 永久不过期', '轻量B版 ¥99/年（69GB/月）', '全节点 x1 倍率不限设备', '提供 ¥680/月 纯净静态原生家宽定制'],
    cons: ['特惠永久包与轻量年付不参与折扣'],
    bestFor: '看重超大性价比永久不限时包（247GB 仅 ¥147）或需要静态原生家宽定制的高阶玩家。',
    latencyNote: '企业级内网 IEPL 专线加持，晚高峰吞吐充裕，Trojan/SS/VLESS 多协议切换自如。',
    unlockNote: '全节点 1x 倍率，常规流媒体与 AI 工具直连可用；定制档提供纯净静态原生家宽 IP。',
    pricingNote: '致敬斯诺克 147 永久 C 套餐折合每 GB 仅 ¥0.595 且永不过期，是目前全库最具特色的永久包。',
    tags: ['iepl', 'under10', 'no-expire', 'trojan', 'ai', 'streaming', 'hysteria2'],
    summary: '光速云（2027-12-07核验）提供轻量B版（¥99/年，69GB/月）与极速A版起月付套餐（¥25/月，168GB），另设致敬斯诺克147永久C套餐（¥147 一次性 247GB），全节点 x1 倍率且不限设备数。',
    plans: [
      { name: '致敬斯诺克147永久C套餐', trafficGB: 247, monthlyPrice: 147, devices: '不限设备', isNoExpire: true, note: '永久不过期，全节点x1' },
      { name: '光速云·轻量B版', trafficGB: 69, monthlyPrice: 8.25, annualPrice: 99, devices: '不限设备', isAnnualOnly: true },
      { name: '光速云·极速A版', trafficGB: 168, monthlyPrice: 25, quarterlyPrice: 74, semiAnnualPrice: 94, annualPrice: 179, devices: '不限设备' },
      { name: '光速云·流光C版', trafficGB: 268, monthlyPrice: 34, quarterlyPrice: 96, semiAnnualPrice: 147, annualPrice: 249, devices: '不限设备' },
      { name: '光速云·量子B版', trafficGB: 568, monthlyPrice: 68, quarterlyPrice: 198, semiAnnualPrice: 375, annualPrice: 667, devices: '不限设备' },
      { name: '光速云·无界A版', trafficGB: 938, monthlyPrice: 138, quarterlyPrice: 398, semiAnnualPrice: 567, annualPrice: 998, devices: '不限设备' },
      { name: '光速云·定制套餐', trafficGB: 500, monthlyPrice: 680, devices: '不限设备', note: '纯净静态原生家宽 IP' },
    ],
  },

  // #9 飞V
  {
    slug: 'feiv',
    name: '飞V (FlyV)',
    tier: 'A',
    foundedYear: 2024,
    foundedDate: '2024年3月',
    architecture: 'IEPL + BGP 专线',
    protocols: ['QUIC/HTTP3', '通用订阅'],
    monthlyPrice: 25.0,
    annualMonthlyAvg: 8.25,
    pricePerGB: 0.167,
    score: 91.9,
    couponCode: '',
    couponDesc: '全档位不限速不限设备',
    officialUrl: 'https://cola.flyvaff.com/#/register/?code=gxmUajhy',
    pros: ['IEPL 专线 + BGP Anycast 多线调度', '最高 1.8TB/月 商业大流量方案', '支持 ¥680/月 原生 IP 独享黄金专线', '年付标准轻量版 ¥99/年'],
    cons: ['无一次性不限时流量包'],
    bestFor: '有大流量商业团队需求（最高 1.8TB/月）或看重 BGP Anycast 智能就近接入体验的办公用户。',
    latencyNote: 'BGP Anycast 自动匹配最优入口，晚高峰跨运营商访问依然保持低抖动与高并发速率。',
    unlockNote: '支持 QUIC/HTTP3 专线传输，流媒体与海外 SaaS/AI 平台访问顺畅。',
    pricingNote: '个人轻度可选 ¥99/年轻量版；团队共享直接上 800G 高端方案或 1.8TB 商业方案，全档位不限速不限设备。',
    tags: ['iepl', 'under10', 'ai', 'streaming', 'emby', 'hysteria2'],
    summary: '飞V（FlyV，2027-12-07核验）提供年付轻量版（¥99/年，65GB/月）及入门方案起多档周期套餐（月付 ¥25 起，150GB/月），最高支持 1.8TB 商业方案与 ¥680/月 原生IP独享专线，全档位不限速、不限设备。',
    plans: [
      { name: '年付标准轻量版', trafficGB: 65, monthlyPrice: 8.25, annualPrice: 99, speedLimit: '不限速', devices: '不限设备', isAnnualOnly: true },
      { name: 'FlyV 入门方案', trafficGB: 150, monthlyPrice: 25, quarterlyPrice: 71.25, semiAnnualPrice: 135, annualPrice: 255, speedLimit: '不限速', devices: '不限设备' },
      { name: 'FlyV 进阶方案', trafficGB: 380, monthlyPrice: 50, quarterlyPrice: 142.5, semiAnnualPrice: 270, annualPrice: 510, speedLimit: '不限速', devices: '不限设备' },
      { name: 'FlyV 高端方案', trafficGB: 800, monthlyPrice: 110, quarterlyPrice: 313.5, semiAnnualPrice: 594, annualPrice: 1122, speedLimit: '不限速', devices: '不限设备' },
      { name: 'FlyV 商业方案', trafficGB: 1800, monthlyPrice: 190, quarterlyPrice: 541.5, semiAnnualPrice: 1026, annualPrice: 1938, speedLimit: '不限速', devices: '不限设备' },
      { name: '原生IP·独享黄金专线', trafficGB: 500, monthlyPrice: 680, speedLimit: '独享带宽', devices: '不限设备' },
    ],
  },

  // #10 灵动云
  {
    slug: 'lingdongyun',
    name: '灵动云',
    tier: 'B',
    foundedYear: 2025,
    foundedDate: '2025年5月',
    architecture: 'IEPL 专线',
    protocols: ['Trojan'],
    monthlyPrice: 20.0,
    annualMonthlyAvg: 8.25,
    pricePerGB: 0.200,
    score: 91.5,
    couponCode: '',
    couponDesc: '全节点 1.0 倍率不限设备',
    officialUrl: 'https://fugui.lingdongaff.com/#/?code=lyfEXnqR',
    pros: ['Trojan 协议专线接入', '灵动·穿云年付仅 ¥99/年（70GB/月）', '月付 ¥20 起，最高 1.5TB 凌霄版', '支持专属公网 IP 私人定制'],
    cons: ['无一次性不限时包'],
    bestFor: '偏好纯 Trojan 强伪装协议、注重全节点 1.0 倍率透明计费的稳健型用户。',
    latencyNote: '专线接入配合 Trojan TLS 伪装，晚高峰抗干扰能力强，延迟曲线平滑。',
    unlockNote: '支持主流 4K 流媒体与海外 AI 办公应用，不限速且不限设备数。',
    pricingNote: '年付穿云版（¥99/年，70GB/月）比同价位 60GB 方案多 10GB/月；月付 ¥20 拂风版适合常规主力使用。',
    tags: ['iepl', 'cheap', 'under10', 'trojan', 'streaming', 'emby'],
    summary: '灵动云（2027-12-07核验）提供灵动·穿云年付特惠（¥99/年，70GB/月）及拂风起多档周期套餐（月付 ¥20 起，100GB/月），最高支持 1.5TB 凌霄版与 ¥680/月 至尊私人定制，全节点 1.0 倍率且不限设备。',
    plans: [
      { name: '灵动·穿云 (年付)', trafficGB: 70, monthlyPrice: 8.25, annualPrice: 99, speedLimit: '不限速', devices: '不限设备', isAnnualOnly: true },
      { name: '灵动·拂风', trafficGB: 100, monthlyPrice: 20, quarterlyPrice: 57, semiAnnualPrice: 108, annualPrice: 204, speedLimit: '不限速', devices: '不限设备' },
      { name: '灵动·驭浪', trafficGB: 300, monthlyPrice: 50, quarterlyPrice: 142.5, semiAnnualPrice: 270, annualPrice: 510, speedLimit: '不限速', devices: '不限设备' },
      { name: '灵动·破晓', trafficGB: 700, monthlyPrice: 100, quarterlyPrice: 285, semiAnnualPrice: 540, annualPrice: 1020, speedLimit: '不限速', devices: '不限设备' },
      { name: '灵动·凌霄', trafficGB: 1500, monthlyPrice: 180, quarterlyPrice: 513, semiAnnualPrice: 972, annualPrice: 1836, speedLimit: '不限速', devices: '不限设备' },
      { name: '至尊私人定制', trafficGB: 500, monthlyPrice: 680, speedLimit: '独立带宽', devices: '不限设备' },
    ],
  },

  // #11 闪跃
  {
    slug: 'shanyue',
    name: '闪跃',
    tier: 'B',
    foundedYear: 2024,
    foundedDate: '2024年9月',
    architecture: '全 IPLC 专线',
    protocols: ['通用订阅'],
    monthlyPrice: 24.0,
    annualMonthlyAvg: 8.0,
    pricePerGB: 0.160,
    score: 91.2,
    couponCode: '',
    couponDesc: '全节点 x1 倍率 · 提供高低两档年付',
    officialUrl: 'https://fugui0077.flashleapaff.com/#/?code=BrzXbgLG',
    pros: ['全 IPLC 纯专线架构', '双年付特惠：¥96/年(60G) 与 ¥180/年(120G)', '所有节点 x1 倍率不限设备', '1TB 跃迁版满足大流量需求'],
    cons: ['暂未提供公开优惠码'],
    bestFor: '希望以 ¥15/月（¥180/年）锁定每月 120GB 全 IPLC 纯专线流量的高性价比年付用户。',
    latencyNote: '全 IPLC 纯专线在晚高峰表现稳健，亚太地区低延迟适合语音会议与游戏加速。',
    unlockNote: '全节点 x1 倍率，主流流媒体与 AI 工具均可稳定访问。',
    pricingNote: '强烈推荐闪跃年付版（高）：¥180/年享 120GB/月纯 IPLC 专线，折合每 GB 仅 ¥0.125。',
    tags: ['iplc', 'iepl', 'under10', 'streaming', 'student', 'emby'],
    summary: '闪跃（2027-12-07核验）提供 ¥96/年 闪跃年付版（60GB/月）与 ¥180/年 高配年付版（120GB/月），周期套餐月付 ¥24 起（闪动 150GB/月），最高支持 1TB 跃迁版，全节点 x1 倍率。',
    plans: [
      { name: '闪跃年付版', trafficGB: 60, monthlyPrice: 8, annualPrice: 96, devices: '不限设备', isAnnualOnly: true },
      { name: '闪跃年付版（高）', trafficGB: 120, monthlyPrice: 15, annualPrice: 180, devices: '不限设备', isAnnualOnly: true },
      { name: '闪动 (Flicker)', trafficGB: 150, monthlyPrice: 24, quarterlyPrice: 64, semiAnnualPrice: 122, annualPrice: 230, devices: '不限设备' },
      { name: '飞跃 (Leap)', trafficGB: 300, monthlyPrice: 44, quarterlyPrice: 118, semiAnnualPrice: 224, annualPrice: 422, devices: '不限设备' },
      { name: '瞬移 (Teleport)', trafficGB: 600, monthlyPrice: 84, quarterlyPrice: 226, semiAnnualPrice: 428, annualPrice: 806, devices: '不限设备' },
      { name: '跃迁 (Warp)', trafficGB: 1000, monthlyPrice: 134, quarterlyPrice: 369, semiAnnualPrice: 698, annualPrice: 1315, devices: '不限设备' },
    ],
  },

  // #12 隐形人
  {
    slug: 'yinxingren',
    name: '隐形人',
    tier: 'B',
    foundedYear: 2024,
    foundedDate: '2024年12月',
    architecture: '全链路专线',
    protocols: ['通用订阅'],
    monthlyPrice: 24.0,
    annualMonthlyAvg: 9.08,
    pricePerGB: 0.167,
    score: 90.8,
    couponCode: '',
    couponDesc: '全节点 1x 计费倍率 · 不限设备',
    officialUrl: 'https://lw.invisibleaff.com/#/?code=q3MyIwlR',
    pros: ['全链路专线 + 云端多路智能优化', '星耀风暴年付 ¥109/年含 80GB/月', '原生 IP 解锁主流流媒体与 AI 工具', '最高 1.6TB 钻石穹顶版'],
    cons: ['暂无公开折扣码'],
    bestFor: '追求 80GB/月 起步年付大流量（¥109/年）与原生 IP 解锁体验的多媒体用户。',
    latencyNote: '云端多路智能优化自动规避拥堵路由，晚高峰 4K 观影与网页加载响应干脆。',
    unlockNote: '原生 IP 落地覆盖全面，Netflix、Disney+ 与 ChatGPT/Claude 表现稳定。',
    pricingNote: '星耀风暴年付（¥109/年，80GB/月）折合 ¥9.08/月，比常规 60GB 年付包宽裕 33% 流量。',
    tags: ['iepl', 'under10', 'ai', 'streaming', 'emby', 'hysteria2'],
    summary: '隐形人（2027-12-07核验）采用云端多路智能优化与全链路专线架构，全节点统一 1x 计费倍率且不限在线设备数，原生 IP 解锁主流流媒体与 AI 工具。',
    plans: [
      { name: '星耀风暴 365天不熄', trafficGB: 80, monthlyPrice: 9.08, annualPrice: 109, devices: '不限设备', isAnnualOnly: true },
      { name: '白银纪元', trafficGB: 144, monthlyPrice: 24, quarterlyPrice: 68.4, semiAnnualPrice: 129.6, annualPrice: 244.8, devices: '不限设备' },
      { name: '黄金序列', trafficGB: 360, monthlyPrice: 48, quarterlyPrice: 136.8, semiAnnualPrice: 259.2, annualPrice: 489.6, devices: '不限设备' },
      { name: '铂金至臻', trafficGB: 750, monthlyPrice: 105, quarterlyPrice: 299.25, semiAnnualPrice: 567, annualPrice: 1071, devices: '不限设备' },
      { name: '钻石穹顶', trafficGB: 1600, monthlyPrice: 185, quarterlyPrice: 527.25, semiAnnualPrice: 999, annualPrice: 1887, devices: '不限设备' },
      { name: '王者定制版', trafficGB: 500, monthlyPrice: 680, speedLimit: '独立带宽', devices: '不限设备' },
    ],
  },

  // #13 梯子云
  {
    slug: 'tiziyun',
    name: '梯子云',
    tier: 'B',
    foundedYear: 2025,
    foundedDate: '2025年2月',
    architecture: 'IEPL + BGP 专线',
    protocols: ['VLESS'],
    monthlyPrice: 25.0,
    annualMonthlyAvg: 7.42,
    pricePerGB: 0.200,
    score: 90.5,
    couponCode: '',
    couponDesc: '年度保活仅 ¥89/年（全库最低年付）',
    officialUrl: 'https://hz.ladderaff.com/#/?code=oPXkik7l',
    pros: ['全库最低年付保活：¥89/年（约 ¥7.42/月）', 'BGP 三网优化 + IEPL 专线', '深度适配 ChatGPT、Claude 与 4K/8K 流媒体', '全节点 1x 倍率不限设备'],
    cons: ['月付入门门槛 ¥25 略高于同级'],
    bestFor: '寻找全库最低价年度保活订阅（¥89/年）或需要 BGP 三网优化 + IEPL 专线的 AI 重度用户。',
    latencyNote: '多入口智能调度配合 BGP 三网优化，电信/联通/移动晚高峰均能维持较低延迟。',
    unlockNote: '深度适配 ChatGPT、Claude 与 4K/8K 超高清流媒体，全节点 1x 计费。',
    pricingNote: '天梯随行·年度保活方案仅 ¥89/年（60GB/月），是全库门槛最低的专线级年付保活选择。',
    tags: ['iepl', 'under10', 'backup', 'ai', 'streaming', 'student', 'emby', 'hysteria2'],
    summary: '梯子云（2027-12-07核验）提供多入口智能调度与 BGP 三网优化及 IEPL 专线，全节点 1x 计费倍率、不限设备数，深度适配 ChatGPT、Claude 与 4K/8K 流媒体。',
    plans: [
      { name: '天梯随行·年度保活', trafficGB: 60, monthlyPrice: 7.42, annualPrice: 89, devices: '不限设备', isAnnualOnly: true },
      { name: '初阶网络·基础视界', trafficGB: 125, monthlyPrice: 25, quarterlyPrice: 71.25, semiAnnualPrice: 135, annualPrice: 255, devices: '不限设备' },
      { name: '中阶加速·极清多线', trafficGB: 350, monthlyPrice: 60, quarterlyPrice: 171, semiAnnualPrice: 324, annualPrice: 612, devices: '不限设备' },
      { name: '高阶专线·全球智联', trafficGB: 750, monthlyPrice: 110, quarterlyPrice: 313.5, semiAnnualPrice: 594, annualPrice: 1122, devices: '不限设备' },
      { name: '顶阶商业·全球骨干', trafficGB: 1600, monthlyPrice: 190, quarterlyPrice: 541.5, semiAnnualPrice: 1026, annualPrice: 1938, devices: '不限设备' },
      { name: '云端独享·私人定制', trafficGB: 500, monthlyPrice: 680, speedLimit: '独立带宽', devices: '不限设备' },
    ],
  },

  // #14 幕光加速
  {
    slug: 'muguang',
    name: '幕光加速',
    tier: 'B',
    foundedYear: 2025,
    foundedDate: '2025年6月',
    architecture: 'BGP 多线 + 专线',
    protocols: ['Shadowsocks'],
    monthlyPrice: 20.0,
    annualMonthlyAvg: 9.08,
    pricePerGB: 0.167,
    score: 90.2,
    couponCode: 'mm88',
    couponDesc: '新人 8 折优惠券',
    iosCode: 'mgjs',
    officialUrl: 'https://njn.twilightaff.com/#/?code=2bnmMa6o',
    pros: ['新人 8 折优惠券 mm88', 'BGP 多线智能调度 + 专线级出口', '全节点 1x 流量倍率不限设备', '流媒体全解锁及 ChatGPT/Claude 支持'],
    cons: ['仅公开 Shadowsocks 协议'],
    bestFor: '习惯 Shadowsocks 轻量低耗电协议、看重新人 8 折优惠与全解锁体验的移动端及桌面用户。',
    latencyNote: 'BGP 多线智能调度配合专线级出口，晚高峰移动端 5G/Wi-Fi 切换重连速度快。',
    unlockNote: '全节点 1x 倍率，支持流媒体全解锁及 ChatGPT/Claude 等 AI 工具。',
    pricingNote: '新人使用优惠码 mm88 享 8 折，暮光·基础版（120G）折后仅 ¥16/月，性价比非常亮眼。',
    tags: ['cheap', 'under10', 'ai', 'streaming', 'emby'],
    summary: '幕光加速（2027-12-07核验，公开档案亦常收录为“暮光加速 / TwiLightNetwork”）采用 BGP 多线智能调度与专线级出口架构，全节点 1x 流量倍率且不限在线设备，支持流媒体全解锁及 ChatGPT/Claude 等 AI 工具。',
    plans: [
      { name: '暮光·年付轻量版', trafficGB: 70, monthlyPrice: 9.08, annualPrice: 109, devices: '不限设备', isAnnualOnly: true },
      { name: '暮光·基础版', trafficGB: 120, monthlyPrice: 20, quarterlyPrice: 57, semiAnnualPrice: 103, annualPrice: 204, devices: '不限设备' },
      { name: '暮光·标准版', trafficGB: 240, monthlyPrice: 40, quarterlyPrice: 114, semiAnnualPrice: 216, annualPrice: 408, devices: '不限设备' },
      { name: '暮光·旗舰版', trafficGB: 700, monthlyPrice: 100, quarterlyPrice: 285, semiAnnualPrice: 540, annualPrice: 1020, devices: '不限设备' },
      { name: '暮光·至尊版', trafficGB: 1500, monthlyPrice: 180, quarterlyPrice: 513, semiAnnualPrice: 972, annualPrice: 1836, devices: '不限设备' },
      { name: '独享私人定制节点', trafficGB: 500, monthlyPrice: 680, speedLimit: '独立带宽', devices: '不限设备' },
    ],
  },

  // #15 浪网 (WaveNet)
  {
    slug: 'langwang',
    name: '浪网 (WaveNet)',
    tier: 'B',
    foundedYear: 2025,
    foundedDate: '2025年4月',
    architecture: 'BGP 多线 + 专线',
    protocols: ['VLESS'],
    monthlyPrice: 30.0,
    annualMonthlyAvg: 9.92,
    pricePerGB: 0.200,
    score: 89.8,
    couponCode: 'lw888',
    couponDesc: '新人首单 6 折（首月仅 ¥18）',
    iosCode: 'lw3',
    officialUrl: 'https://sa.wavenetaff.com/#/?code=S0kSlULT',
    pros: ['新人首单 6 折超强优惠（首月仅 ¥18）', 'BGP 多线智能调度 + 纯专线出口', '最高 2.0TB/月 商业大流量套餐', '全节点 1x 倍率不限设备'],
    cons: ['原价月付 ¥30 起步偏高'],
    bestFor: '想趁新人首单 6 折低价尝鲜纯专线出口，或需要 2.0TB/月 超大流量商业套餐的团队用户。',
    latencyNote: 'BGP 多线调度 + 纯专线出口，晚高峰大流量并发稳定，适合重度下载与团队协作。',
    unlockNote: '全节点 1x 计费倍率，主流流媒体与 AI 研发工具均可稳定使用。',
    pricingNote: '务必使用新人 6 折码 lw888，入门 150G 套餐首月仅需 ¥18；长期使用可关注 ¥119/年标准版。',
    tags: ['iepl', 'under10', 'ai', 'streaming', 'emby', 'hysteria2'],
    summary: 'WaveNet 浪网（2027-12-07核验）主打 BGP 多线智能调度与纯专线出口，全节点 1x 计费倍率、不限设备数，覆盖日常办公、流媒体与大流量团队需求。',
    plans: [
      { name: '浪网 年付标准', trafficGB: 80, monthlyPrice: 9.92, annualPrice: 119, devices: '不限设备', isAnnualOnly: true },
      { name: '浪网 入门', trafficGB: 150, monthlyPrice: 30, quarterlyPrice: 85.5, semiAnnualPrice: 162, annualPrice: 306, devices: '不限设备' },
      { name: '浪网 进阶', trafficGB: 400, monthlyPrice: 70, quarterlyPrice: 199.5, semiAnnualPrice: 378, annualPrice: 714, devices: '不限设备' },
      { name: '浪网 高端', trafficGB: 800, monthlyPrice: 120, quarterlyPrice: 342, semiAnnualPrice: 648, annualPrice: 1224, devices: '不限设备' },
      { name: '浪网 商业', trafficGB: 2000, monthlyPrice: 200, quarterlyPrice: 570, semiAnnualPrice: 1080, annualPrice: 2040, devices: '不限设备' },
      { name: '浪网 定制线路包', trafficGB: 500, monthlyPrice: 680, speedLimit: '独享带宽', devices: '不限设备' },
    ],
  },
];

export const TOTAL_PROVIDERS = PROVIDERS.length;
export const TOTAL_PLANS = PROVIDERS.reduce((sum, p) => sum + p.plans.length, 0);

export interface TopicMeta {
  tag: string;
  title: string;
  shortTitle: string;
  desc: string;
  category: '价格预算' | '线路架构' | '使用场景';
}

export const TOPICS: TopicMeta[] = [
  { tag: 'under10', title: '10元以内便宜机场推荐', shortTitle: '10元以内便宜机场', desc: '年付折合月均 ≤10 元的高性价比入门与保活方案', category: '价格预算' },
  { tag: 'cheap', title: '20元以下高性价比机场', shortTitle: '20元高性价比', desc: '月付 ≤20 元兼顾速度与稳定性的主力方案', category: '价格预算' },
  { tag: 'no-expire', title: '不限时按量付费机场合集', shortTitle: '不限时按量套餐', desc: '流量永不过期，低频用户与备用首选', category: '价格预算' },
  { tag: 'student', title: '学生党平价稳定机场', shortTitle: '学生党专属推荐', desc: '低预算、支持学术检索与 GitHub 加速', category: '价格预算' },
  { tag: 'iepl', title: 'IEPL 专线高端机场榜单', shortTitle: 'IEPL 专线机场', desc: '内网过境低丢包，晚高峰 4K 秒开', category: '线路架构' },
  { tag: 'iplc', title: 'IPLC 独享专线机场评测', shortTitle: 'IPLC 顶级专线', desc: '全 IPLC 专线架构与高 SLA 稳定保障', category: '线路架构' },
  { tag: 'trojan', title: '支持 Trojan 协议机场', shortTitle: 'Trojan 协议专线', desc: '伪装 HTTPS 流量，强抗干扰协议', category: '线路架构' },
  { tag: 'hysteria2', title: '新一代协议抗丢包机场', shortTitle: '新一代协议专线', desc: '支持 VLESS / QUIC 等现代高性能协议', category: '线路架构' },
  { tag: 'ai', title: 'ChatGPT / Claude 稳定解锁机场', shortTitle: 'AI 工具原生解锁', desc: '纯净原生落地，拒绝降智与封号', category: '使用场景' },
  { tag: 'streaming', title: 'Netflix / Disney+ 4K 流媒体机场', shortTitle: '4K 流媒体解锁', desc: '全区非自制剧解锁与大带宽保障', category: '使用场景' },
  { tag: 'emby', title: '大流量影音与 4K/8K 专线', shortTitle: '大流量影音专线', desc: '1TB–2TB 大流量档位与 1x 倍率保障', category: '使用场景' },
  { tag: 'backup', title: '高可用应急备用机场推荐', shortTitle: '应急备用节点', desc: '低价年付保活与永久不限时流量包', category: '使用场景' },
];

export interface ClientMeta {
  slug: string;
  name: string;
  platforms: string;
  badge: string;
  desc: string;
  downloadUrl: string;
  downloadLabel: string;
}

export const CLIENTS: ClientMeta[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    platforms: 'Win / macOS / Linux',
    badge: '桌面首选',
    desc: '基于 Mihomo 内核的现代开源桌面客户端',
    downloadUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    downloadLabel: 'GitHub Releases 官方下载',
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket (小火箭)',
    platforms: 'iOS / iPadOS',
    badge: 'iOS 标配',
    desc: '苹果生态最轻快的全协议代理工具',
    downloadUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    downloadLabel: 'App Store 美区官方下载',
  },
  {
    slug: 'stash',
    name: 'Stash',
    platforms: 'iOS / macOS',
    badge: 'Clash 生态',
    desc: '完美兼容 Clash 规则集的苹果端精品工具',
    downloadUrl: 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349',
    downloadLabel: 'App Store 官方下载',
  },
  {
    slug: 'flclash',
    name: 'FlClash',
    platforms: 'Win / Mac / Android',
    badge: '全平台',
    desc: 'Flutter 驱动的多端统一界面 Mihomo 客户端',
    downloadUrl: 'https://github.com/chen08209/FlClash/releases',
    downloadLabel: 'GitHub Releases 官方下载',
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    platforms: 'Windows / Linux',
    badge: '老牌极客',
    desc: '支持 Xray / Sing-box 多核心的经典工具',
    downloadUrl: 'https://github.com/2dust/v2rayN/releases',
    downloadLabel: 'GitHub Releases 官方下载',
  },
  {
    slug: 'sing-box',
    name: 'sing-box (SFA/SFI)',
    platforms: '全平台',
    badge: '新一代内核',
    desc: '高性能通用代理平台，原生支持 VLESS/Hy2',
    downloadUrl: 'https://github.com/SagerNet/sing-box/releases',
    downloadLabel: 'GitHub Releases 官方下载',
  },
];

export interface DocNavGroup {
  id: string;
  title: string;
  items: { title: string; href: string }[];
}

export const DOCS_SIDEBAR_GROUPS: DocNavGroup[] = [
  {
    id: 'selection',
    title: '选型精算',
    items: [
      { title: '2027 机场选购避坑与测速指标体系', href: '/wiki/how-to-choose' },
      { title: '月付、年付与不限时套餐精算模型', href: '/wiki/pricing-math' },
      { title: '如何判断机场是否虚标流量与节点倍率', href: '/wiki/multiplier-check' },
      { title: '主力机场 + 备用机场双订阅最佳实践', href: '/wiki/dual-subscription' },
      { title: '学生党 10 元以内年付保活机场选购攻略', href: '/wiki/student-budget-guide' },
      { title: '跨境团队与重度 AI 开发者大流量选型方案', href: '/wiki/team-ai-selection' },
    ],
  },
  {
    id: 'protocols',
    title: '协议科普',
    items: [
      { title: 'IEPL vs IPLC vs BGP 中转架构全解析', href: '/wiki/iepl-vs-iplc' },
      { title: 'Shadowsocks / Trojan / VLESS / Hy2 对比', href: '/wiki/protocol-comparison' },
      { title: '什么是原生 IP、广播 IP 与住宅家宽', href: '/wiki/native-ip-guide' },
      { title: 'TUN 虚拟网卡模式与系统代理区别', href: '/wiki/tun-vs-system-proxy' },
      { title: 'Mihomo (Clash.Meta) 与 sing-box 内核深度对比', href: '/wiki/mihomo-vs-singbox' },
      { title: 'Fake-IP 与 Redir-Host DNS 分流原理详解', href: '/wiki/fake-ip-dns-guide' },
    ],
  },
  {
    id: 'desktop-clients',
    title: '桌面端教程',
    items: [
      { title: 'Clash Verge Rev 安装与订阅导入指南', href: '/client/clash-verge-rev' },
      { title: 'v2rayN 核心切换与分流规则配置', href: '/client/v2rayn' },
      { title: 'FlClash 桌面端一键同步配置教程', href: '/client/flclash' },
    ],
  },
  {
    id: 'mobile-clients',
    title: '移动端教程',
    items: [
      { title: 'Shadowrocket (小火箭) 从零上手教程', href: '/client/shadowrocket' },
      { title: 'Stash 规则覆写与 MitM 解锁配置', href: '/client/stash' },
      { title: 'sing-box (SFA/SFI) 订阅转换与配置', href: '/client/sing-box' },
    ],
  },
  {
    id: 'troubleshooting',
    title: '故障排查',
    items: [
      { title: '订阅链接更新失败 / 节点全超时排查', href: '/wiki/sub-update-failed' },
      { title: 'ChatGPT 提示 Access Denied 解决方案', href: '/wiki/chatgpt-unlock-fix' },
      { title: '开启代理后国内网站变慢（DNS 泄漏修复）', href: '/wiki/dns-leak-fix' },
      { title: '路由器透明代理与局域网共享排障', href: '/wiki/router-proxy-fix' },
      { title: 'Claude / Gemini 地区限制与降智恢复指南', href: '/wiki/claude-gemini-fix' },
      { title: 'Netflix 仅显示自制剧与 Disney+ 报错修复', href: '/wiki/streaming-unlock-fix' },
    ],
  },
];

export const HOT_VS_PAIRS: { pair: string; label: string }[] = [
  { pair: 'shenxing-jiasu-vs-dalaoyun', label: '神行加速 vs 大佬云' },
  { pair: 'shenxing-jiasu-vs-liulianyun', label: '神行加速 vs 榴莲云' },
  { pair: 'shenxing-jiasu-vs-huanqiuti', label: '神行加速 vs 环球梯' },
  { pair: 'dalaoyun-vs-shandianshu', label: '大佬云 vs 闪电鼠' },
  { pair: 'dalaoyun-vs-yunjiexian', label: '大佬云 vs 云界线' },
  { pair: 'jilianyun-vs-guangsuyun', label: '极连云 vs 光速云' },
  { pair: 'feiv-vs-lingdongyun', label: '飞V vs 灵动云' },
  { pair: 'shanyue-vs-yinxingren', label: '闪跃 vs 隐形人' },
  { pair: 'tiziyun-vs-muguang', label: '梯子云 vs 幕光加速' },
  { pair: 'muguang-vs-langwang', label: '幕光加速 vs 浪网' },
];

export function getProviderBySlug(slug: string): Provider | undefined {
  return PROVIDERS.find((p) => p.slug === slug);
}
