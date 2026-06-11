import http from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillRoot = path.resolve(__dirname, '..');
const publicDir = path.join(__dirname, 'public');
const packageDir = path.join(skillRoot, 'package');
const researchPath = path.join(skillRoot, 'references', 'research', 'global-graduation-travel.md');
const researchText = existsSync(researchPath) ? readFileSync(researchPath, 'utf8') : '';

const port = Number(process.env.PORT || 5188);

const versions = [
  {
    id: 'relax',
    name: '松弛感版',
    tagline: '先让身体和脑子从考试状态里退出来。',
    bestFor: '刚考完、预算有限、还要等查分或志愿填报的学生。'
  },
  {
    id: 'friends',
    name: '朋友告别版',
    tagline: '把“最后一次一起做某事”设计成可以留下来的记忆。',
    bestFor: '同学朋友小团体、毕业照、主题乐园、民宿聚会。'
  },
  {
    id: 'family',
    name: '家庭奖励版',
    tagline: '奖励孩子，也给亲子关系一个缓冲期。',
    bestFor: '父母陪同、亲子 1+1、重视安全和舒适的家庭。'
  },
  {
    id: 'city',
    name: '城市打卡版',
    tagline: '围绕吃、拍、买、玩、看展和巡礼设计城市体验。',
    bestFor: '网红城市、主题乐园、日韩短途、演唱会展览。'
  },
  {
    id: 'safety',
    name: '安全预算版',
    tagline: '先把证件、年龄、住宿、夜间、海边和预算讲清楚。',
    bestFor: '家长审核、学校活动、朋友团跨城或跨境出行。'
  },
  {
    id: 'ultimate',
    name: '终极版',
    tagline: '综合放松、朋友、家庭、城市和安全，输出三套方案。',
    bestFor: '正式咨询、产品策划、内容矩阵、完整路线草案。'
  }
];

const destinationCards = [
  {
    id: 'china-mainland',
    region: '中国大陆',
    confidence: 'high',
    places: ['成都', '昆明', '重庆', '北京', '南京', '上海', '三亚', '青岛', '厦门', '杭州', '西安'],
    activities: ['高铁短途', '主题乐园', '海边玩水', '美食打卡', '历史文化地', '买大学装备', '考驾照', '健身和形象升级'],
    tags: ['高考', '国内', '亲子', '短途', '主题乐园', '城市', '海边'],
    safety: ['避开查分和志愿填报关键日期', '核验门票预约和未成年人酒店入住规则', '给购物和医美消费设上限'],
    sources: [
      ['新华网 2025 高考毕业热门旅游指南', 'https://www.news.cn/travel/20250610/0557d6d5dbc4412a93cda680768fd873/c.html'],
      ['China Daily 后高考经济报道', 'https://global.chinadaily.com.cn/a/202507/03/WS6865d4bea31000e9a5739d6b.html']
    ]
  },
  {
    id: 'japan-korea',
    region: '日本/韩国',
    confidence: 'high',
    places: ['东京迪士尼', 'USJ', '东京', '大阪', '京都', '冲绳', '首尔', '釜山', '济州', 'Lotte World', 'Everland'],
    activities: ['主题乐园', '制服毕业照', '动漫/影视巡礼', '美妆购物', '咖啡馆打卡', '文化设施优惠'],
    tags: ['日韩', '主题乐园', '购物', '二次元', '城市', '短途出境'],
    safety: ['核验护照签证和入境政策', '核验乐园门票预约', '未成年人跨境需监护人确认'],
    sources: [
      ['Shingakunet 日本卒业旅行调查', 'https://shingakunet.com/journal/fromsapuri/20240227000001/'],
      ['Korea JoongAng Daily Suneung 后优惠报道', 'https://www.koreajoongangdaily.com/korea/ministry-of-culture-helps-test-takers-unwind-with-discounts-and-freebies/11573699']
    ]
  },
  {
    id: 'australia-nz',
    region: '澳大利亚/新西兰',
    confidence: 'high',
    places: ['Gold Coast', 'Victor Harbor', 'Byron Bay', 'Fiji', 'Bali', 'Queenstown'],
    activities: ['Schoolies', '海滩庆祝', '音乐活动', '户外冒险', '朋友团度假'],
    tags: ['澳洲', '新西兰', '海边', '派对', '冒险', '毕业庆祝'],
    safety: ['Schoolies 需优先看官方安全指南', '核验年龄限制和住宿规则', '海边和夜间活动要有结伴机制'],
    sources: [
      ['Queensland Safer Schoolies', 'https://www.saferschoolies.qld.gov.au/'],
      ['Encounter Youth Schoolies Festival', 'https://www.encounteryouth.com.au/schoolies-festival/'],
      ['Unleashed Grad Trips', 'https://www.unleashedtravel.com.au/']
    ]
  },
  {
    id: 'north-america',
    region: '美国/墨西哥/加勒比',
    confidence: 'high',
    places: ['Ocean City', 'Myrtle Beach', 'Cancun', 'Riviera Maya', 'Puerto Vallarta', 'New York', 'Los Angeles'],
    activities: ['Senior Week', '毕业旅行团', '海滩度假', '主题乐园', '城市体验'],
    tags: ['美国', '墨西哥', '加勒比', '海边', '毕业旅行团', '城市'],
    safety: ['核验年龄限制、饮酒法规和酒店入住规则', '优先选择正规旅行服务和官方安全提醒', '设置夜间返程和紧急联系人'],
    sources: [
      ['Ocean City Senior Week Safety Tips', 'https://oceancitymd.gov/oc/departments/police/senior-week-safety-tips/'],
      ['GradCity Graduation Trips', 'https://gradcity.com/'],
      ['MexicoDestinos Viajes de Graduacion', 'https://www.mexicodestinos.com/paquetes/viajes-de-graduacion/']
    ]
  },
  {
    id: 'europe',
    region: '欧洲',
    confidence: 'high',
    places: ['Lloret de Mar', 'Magaluf', 'Zrce Beach', 'Zante', 'Ayia Napa', '伦敦', '巴黎', '罗马', '佛罗伦萨', '巴塞罗那'],
    activities: ['Abireisen', 'viaggio di maturita', '海岛毕业旅行', '文化城市游', '音乐节和夜生活'],
    tags: ['欧洲', '文化', '海岛', '派对', '毕业旅行', '城市'],
    safety: ['派对目的地必须先核验年龄和住宿规则', '文化城市游更适合家庭或初次欧洲旅行', '防盗和夜间交通要写进计划'],
    sources: [
      ['RUF Abireisen', 'https://www.ruf.de/abireisen'],
      ['VG Mania Viaggio di Maturita', 'https://www.vgmania.eu/viaggio-di-maturita/'],
      ['Natuaventura Viajes de Fin de Curso', 'https://natuaventura.com/los-mejores-destinos-para-viajes-de-fin-de-curso/']
    ]
  },
  {
    id: 'latin-america',
    region: '拉美',
    confidence: 'high',
    places: ['Bariloche', 'Porto Seguro', 'Cancun', 'Riviera Maya'],
    activities: ['viaje de egresados', '毕业旅行团', '湖区滑雪', '海边度假', '大型毕业派对'],
    tags: ['拉美', '阿根廷', '巴西', '墨西哥', '海边', '滑雪', '毕业旅行团'],
    safety: ['优先核验正规旅行社和活动组织方', '派对活动要核验年龄和监护要求', '长途旅行要准备保险和应急联系人'],
    sources: [
      ['Bariloche Turismo Viaje de Egresados', 'https://barilocheturismo.gob.ar/es/viaje-de-egresados'],
      ['Forma Turismo Porto Seguro', 'https://www.formaturismo.com.br/porto-seguro/'],
      ['MexicoDestinos Viajes de Graduacion', 'https://www.mexicodestinos.com/paquetes/viajes-de-graduacion/']
    ]
  },
  {
    id: 'india-south-africa',
    region: '印度/南非',
    confidence: 'high',
    places: ['Rishikesh', 'Manali', 'Goa', '喜马拉雅徒步', 'Ballito', 'Plettenberg Bay'],
    activities: ['Board exams 后营地', '徒步', '露营', '漂流', '海边放松', 'Matric Rage'],
    tags: ['印度', '南非', '冒险', '徒步', '海边', '营地', 'Rage'],
    safety: ['户外活动要核验资质和天气', 'Rage 类活动要优先看官方安全提示', '未成年人必须有监护和保险'],
    sources: [
      ['Foliage Outdoors Camps', 'https://www.foliageoutdoors.com/collections/camps-for-10th-12th-graders-after-board-exams'],
      ['Times of India Board Exams 后冒险旅行', 'https://timesofindia.indiatimes.com/city/thane/after-board-exams-students-take-to-adventure-trips-trekking/articleshow/68661623.cms'],
      ['SAnews Matric Rage Safety', 'https://www.sanews.gov.za/south-africa/matriculants-urged-celebrate-safely-after-exams']
    ]
  },
  {
    id: 'nearby-low-budget',
    region: '低预算附近玩',
    confidence: 'high',
    places: ['本城商圈', '大学城', '高铁 1-2 小时城市', '朋友家', '民宿', '温泉', '露营地'],
    activities: ['KTV', '烧烤', '剧本杀', '密室', '电影', '毕业照', '咖啡馆聊天', '买大学装备'],
    tags: ['低预算', '附近', '短途', '朋友', '放松', '无需远行'],
    safety: ['聚会地点要确认消防和住宿合规', '夜间返程不要落单', '预算要预留返程和应急钱'],
    sources: [
      ['调研底稿：低预算附近玩', 'local:references/research/global-graduation-travel.md']
    ]
  }
];

const fallbackSources = destinationCards.flatMap((card) =>
  card.sources.map(([title, url]) => ({ title, url, region: card.region, confidence: card.confidence }))
);

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg'
};

function sendJson(res, payload, status = 200) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(payload, null, 2));
}

function sendText(res, text, status = 200, contentType = 'text/plain; charset=utf-8') {
  res.writeHead(status, {
    'Content-Type': contentType,
    'Access-Control-Allow-Origin': '*'
  });
  res.end(text);
}

function normalize(value) {
  return String(value || '').trim().toLowerCase();
}

function scoreCard(card, query) {
  const haystack = normalize([card.region, ...card.places, ...card.activities, ...card.tags].join(' '));
  const text = normalize(query);
  if (!text) return card.id === 'china-mainland' || card.id === 'nearby-low-budget' ? 3 : 1;

  let score = 0;
  for (const token of text.split(/[\s,，。；;、/]+/).filter(Boolean)) {
    if (haystack.includes(token)) score += 2;
  }
  for (const item of [...card.places, ...card.tags]) {
    if (text.includes(normalize(item))) score += 4;
  }
  if (/高考|毕业|考完|查分|志愿/.test(query) && card.id === 'china-mainland') score += 3;
  if (/朋友|同学|毕业照|聚会|民宿/.test(query) && ['friends', 'nearby-low-budget'].includes(card.id)) score += 2;
  if (/家长|父母|亲子|安全/.test(query) && ['china-mainland', 'nearby-low-budget'].includes(card.id)) score += 2;
  if (/海|岛|沙滩|冲浪|潜水/.test(query) && /海边|岛|沙滩/.test(haystack)) score += 3;
  if (/乐园|迪士尼|环球|usj|lotte|everland/i.test(query) && /乐园|迪士尼|usj|lotte|everland/i.test(haystack)) score += 4;
  if (/日韩|日本|韩国|东京|大阪|首尔|济州/.test(query) && card.id === 'japan-korea') score += 5;
  if (/欧洲|德国|意大利|西班牙|希腊|巴黎|伦敦|罗马/.test(query) && card.id === 'europe') score += 5;
  if (/澳洲|澳大利亚|新西兰|schoolies|斐济|黄金海岸/i.test(query) && card.id === 'australia-nz') score += 5;
  if (/美国|墨西哥|坎昆|加勒比|senior week/i.test(query) && card.id === 'north-america') score += 5;
  return score;
}

function pickCards(query, limit = 4) {
  const scored = destinationCards
    .map((card) => ({ card, score: scoreCard(card, query) }))
    .sort((a, b) => b.score - a.score);
  const hasQuery = normalize(query).length > 0;
  const candidates = hasQuery ? scored.filter((item) => item.score > 0) : scored;
  const safeCandidates = candidates.length ? candidates : scored;
  return safeCandidates
    .slice(0, limit)
    .map((item) => item.card);
}

function extractProfile(body) {
  const text = `${body.message || ''} ${body.origin || ''} ${body.budget || ''} ${body.days || ''}`;
  const daysMatch = text.match(/(\d{1,2})\s*(天|日|day|days)/i);
  const budgetMatch = text.match(/(\d{3,6})\s*(元|块|rmb|人民币|预算)?/i);
  const companions = [];
  if (/父母|家长|亲子|妈妈|爸爸/.test(text)) companions.push('父母/家长');
  if (/朋友|同学|室友|小团体/.test(text)) companions.push('朋友/同学');
  if (/一个人|独自|solo/i.test(text)) companions.push('独自');
  return {
    origin: body.origin || '',
    days: body.days || (daysMatch ? `${daysMatch[1]}天` : ''),
    budget: body.budget || (budgetMatch ? `${budgetMatch[1]}元左右` : ''),
    companions: body.companions || companions.join('、'),
    preferences: body.preferences || '',
    constraints: body.constraints || ''
  };
}

function missingFields(profile) {
  const missing = [];
  if (!profile.origin) missing.push('出发地/所在城市');
  if (!profile.days) missing.push('可出行日期或天数');
  if (!profile.budget) missing.push('预算范围');
  if (!profile.companions) missing.push('同行人和是否已满 18 岁');
  if (!profile.preferences) missing.push('偏好：海边、城市、主题乐园、文化、购物、自然或低预算附近玩');
  return missing;
}

function versionById(id) {
  return versions.find((version) => version.id === id) || versions.find((version) => version.id === 'ultimate');
}

function formatList(items) {
  return items.map((item) => `- ${item}`).join('\n');
}

function buildPlan(body) {
  const message = String(body.message || '').trim();
  const version = versionById(body.version);
  const profile = extractProfile(body);
  const query = [message, profile.origin, profile.preferences, profile.companions, profile.constraints].join(' ');
  const cards = pickCards(query, version.id === 'ultimate' ? 4 : 3);
  const missing = missingFields(profile);
  const primary = cards[0];
  const sources = Array.from(
    new Map(cards.flatMap((card) => card.sources).map(([title, url]) => [url, { title, url }])).values()
  );

  const planA = `### A. 稳妥短途\n- 去处：${primary.places.slice(0, 4).join('、')} 或本地高铁 1-4 小时圈。\n- 会做的事：${primary.activities.slice(0, 5).join('、')}。\n- 适合：刚考完需要恢复、家长希望安全可控、还要等查分和志愿填报。\n- 风险：${primary.safety[0]}。`;
  const friendCard = cards.find((card) => /朋友|主题乐园|海边|毕业/.test(card.tags.join(''))) || cards[1] || primary;
  const planB = `### B. 朋友记忆\n- 去处：${friendCard.places.slice(0, 5).join('、')}。\n- 会做的事：毕业照、同款小物、城市打卡、主题乐园、民宿或 KTV 收尾。\n- 适合：同学小团体想留下高中最后一段共同记忆。\n- 风险：未成年人住宿、夜间返程、AA 预算和家长同意要提前写清楚。`;
  const advancedCard = cards[2] || cards[1] || primary;
  const planC = `### C. 进阶远行\n- 去处：${advancedCard.region}：${advancedCard.places.slice(0, 5).join('、')}。\n- 会做的事：${advancedCard.activities.slice(0, 5).join('、')}。\n- 适合：预算更高、证件齐全、家长或正规团队可支持的旅行。\n- 风险：${advancedCard.safety.slice(0, 2).join('；')}。`;

  const answer = `## 核心判断\n${version.name}适合这个问题。${version.tagline} 目前可以先把方案做成“短途恢复 + 朋友纪念 + 进阶远行”三档，真实出行前再核验价格、证件、年龄和安全规则。\n\n## 已知信息\n- 出发地：${profile.origin || '未提供'}\n- 时间/天数：${profile.days || '未提供'}\n- 预算：${profile.budget || '未提供'}\n- 同行人：${profile.companions || '未提供'}\n- 偏好：${profile.preferences || message || '未提供'}\n- 约束：${profile.constraints || '未提供'}\n\n## 信息缺口\n${missing.length ? formatList(missing) : '- 暂无明显缺口，可以进入细化行程。'}\n\n## 三套方案\n${planA}\n\n${planB}\n\n${planC}\n\n## 可以做的事\n- 放松恢复：睡眠、慢逛、电影、咖啡馆、温泉、海边散步。\n- 拍照纪念：毕业照、同款发箍/校服照、城市地标、短视频收尾。\n- 城市体验：主题乐园、美食街、展览、大学城、夜景但不落单。\n- 购物准备：手机、电脑、行李箱、护肤、衣服、大学生活用品。\n- 成长准备：考驾照、健身、语言课、基础理财、旅行规划分工。\n\n## 风险和预算\n- 证件/签证：跨境、港澳台和出境旅行必须实时核验。\n- 住宿/年龄：未成年人入住、多人入住和派对目的地要提前问酒店。\n- 交通：保留返程票、末班车和备用打车预算。\n- 天气/安全：海边、水上、滑雪、徒步、夜间活动需要保险和应急联系人。\n- 预算：交通、住宿、门票、餐饮、购物、保险、备用金分开算。\n\n## 下一步核验\n1. 景区、乐园、演出、酒店和交通的最新价格与开放状态。\n2. 身份证、护照、签证、通行证和未成年人入住规则。\n3. 查分、志愿填报、学校毕业手续等关键日期。\n4. 当地天气、海边安全、夜间治安和医疗资源。\n5. 家长或监护人确认。`;

  return {
    version,
    profile,
    missing,
    answer,
    cards,
    sources,
    researchBytes: Buffer.byteLength(researchText, 'utf8')
  };
}

function searchSources(query) {
  const text = normalize(query);
  const cards = pickCards(query, 6);
  const curated = fallbackSources.filter((source) => {
    const haystack = normalize(`${source.title} ${source.region} ${source.url}`);
    return !text || haystack.includes(text) || cards.some((card) => card.region === source.region);
  });
  const links = [
    {
      title: `Bing 实时搜索：${query || '高考后毕业旅行'}`,
      url: `https://www.bing.com/search?q=${encodeURIComponent(query || '高考后毕业旅行')}`,
      type: 'live-search-link'
    },
    {
      title: `DuckDuckGo 实时搜索：${query || 'post exam graduation trip'}`,
      url: `https://duckduckgo.com/?q=${encodeURIComponent(query || 'post exam graduation trip')}`,
      type: 'live-search-link'
    }
  ];
  return { curated: curated.slice(0, 12), liveSearchLinks: links, matchedRegions: cards.map((card) => card.region) };
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const text = Buffer.concat(chunks).toString('utf8');
  if (!text) return {};
  return JSON.parse(text);
}

async function serveStatic(req, res, pathname) {
  const filePath = pathname === '/' ? path.join(publicDir, 'index.html') : path.join(publicDir, pathname.replace(/^\/+/, ''));
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(publicDir)) {
    sendText(res, 'Forbidden', 403);
    return;
  }
  if (!existsSync(resolved)) {
    sendText(res, 'Not found', 404);
    return;
  }
  const content = await readFile(resolved);
  const contentType = mimeTypes[path.extname(resolved)] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  res.end(content);
}

async function servePackageFile(res, filename, contentType) {
  const filePath = path.join(packageDir, filename);
  if (!existsSync(filePath)) {
    sendText(res, 'Not found', 404);
    return;
  }
  const content = await readFile(filePath);
  res.writeHead(200, {
    'Content-Type': contentType,
    'Access-Control-Allow-Origin': '*'
  });
  res.end(content);
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'OPTIONS') {
      sendJson(res, { ok: true });
      return;
    }

    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

    if (req.method === 'GET' && url.pathname === '/api/health') {
      sendJson(res, {
        ok: true,
        name: 'gaokao-travel-assistant',
        version: '0.1.0',
        port,
        researchLoaded: researchText.length > 0,
        researchBytes: Buffer.byteLength(researchText, 'utf8')
      });
      return;
    }

    if (req.method === 'GET' && url.pathname === '/openapi.json') {
      await servePackageFile(res, 'openapi.json', 'application/json; charset=utf-8');
      return;
    }

    if (req.method === 'GET' && (url.pathname === '/ai-plugin.json' || url.pathname === '/.well-known/ai-plugin.json')) {
      await servePackageFile(res, 'ai-plugin.json', 'application/json; charset=utf-8');
      return;
    }

    if (req.method === 'GET' && url.pathname === '/legal') {
      sendText(
        res,
        '<!doctype html><meta charset="utf-8"><title>Legal</title><body><h1>高考后去哪玩助手</h1><p>本工具只提供旅行灵感、路线草案和核验清单。真实出行前必须核验价格、证件、年龄、住宿、天气和安全规则。</p></body>',
        200,
        'text/html; charset=utf-8'
      );
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/versions') {
      sendJson(res, { versions });
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/search') {
      const q = url.searchParams.get('q') || url.searchParams.get('keywords') || '';
      sendJson(res, searchSources(q));
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/chat') {
      const body = await readBody(req);
      if (!body.message) {
        sendJson(res, { error: 'message is required' }, 400);
        return;
      }
      const plan = buildPlan(body);
      const search = body.autoSearch ? searchSources(body.message) : null;
      sendJson(res, { ...plan, search });
      return;
    }

    if (req.method === 'GET') {
      await serveStatic(req, res, url.pathname);
      return;
    }

    sendText(res, 'Method not allowed', 405);
  } catch (error) {
    sendJson(res, { error: error.message || 'Internal error' }, 500);
  }
});

server.listen(port, () => {
  console.log(`Gaokao travel assistant running at http://localhost:${port}`);
});
