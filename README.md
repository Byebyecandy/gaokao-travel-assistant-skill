<p align="center">
  <img src="assets/brand/hero.svg" width="760" alt="高考后去哪玩助手">
</p>

<p align="center">
  <strong>把全球高中大考后的旅行与活动调研，封装成一个可调用的 Agent Skill + 本地 Web App。</strong>
</p>

<p align="center">
  从“考完去哪里玩”到“和谁去、怎么玩、怎么避坑”，把学生放松、朋友告别、家庭奖励、城市打卡和安全预算整理成可复用方案。
</p>

<p align="center">
  <a href="https://github.com/Byebyecandy/gaokao-travel-assistant-skill/releases"><img alt="Release" src="https://img.shields.io/badge/release-v0.1.0-1f7a64?style=for-the-badge"></a>
  <a href="SKILL.md"><img alt="Skill" src="https://img.shields.io/badge/Skill-6%20Versions-d9654f?style=for-the-badge"></a>
  <a href="package/openapi.json"><img alt="OpenAPI" src="https://img.shields.io/badge/OpenAPI-3.1-276a8f?style=for-the-badge"></a>
  <a href="app/package.json"><img alt="Node" src="https://img.shields.io/badge/Node.js-%3E%3D18-3c873a?style=for-the-badge"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/license-MIT-e7b84d?style=for-the-badge"></a>
</p>

<p align="center">
  <a href="#快速开始"><strong>快速开始</strong></a>
  ·
  <a href="SKILL.md"><strong>Skill 说明</strong></a>
  ·
  <a href="references/research/global-graduation-travel.md"><strong>调研底稿</strong></a>
  ·
  <a href="references/research/source-check.md"><strong>来源核验</strong></a>
  ·
  <a href="package/openapi.json"><strong>OpenAPI</strong></a>
</p>

---

## 这是什么

`gaokao-travel-assistant-skill` 是一个面向高考后、A-Level/Abitur/Matric/Suneung/Schoolies 等高中大考结束场景的旅行与活动助手。

它不是普通景点推荐器，而是围绕一个真实的考后空档期问题工作：

> 学生终于从考试状态里出来，想放松、想和朋友告别、想拥有一点自主感；家长又关心安全、预算、证件、住宿、志愿填报和现实边界。

这个仓库把全球调研整理成三层能力：

- **Agent Skill**：可被 Codex/Agent 调用的 `SKILL.md`，内置 6 个方法版本。
- **Research Pack**：全球考后旅行与活动资料、来源可信度和实时核验策略。
- **Local Web App**：一个零依赖 Node.js 本地应用，提供页面、API、OpenAPI 和嵌入示例。

## 6 个版本

| 版本 | 适合场景 | 输出重点 |
| --- | --- | --- |
| 松弛感版 | 刚考完、身体和脑子都很累 | 低强度短途、睡眠恢复、慢逛和留白 |
| 朋友告别版 | 同学朋友小团体 | 毕业照、主题乐园、民宿聚会、预算平摊 |
| 家庭奖励版 | 父母陪同或家长审核 | 亲子 1+1、安全舒适、志愿填报避让 |
| 城市打卡版 | 网红城市、日韩短途、演唱会展览 | 吃、拍、买、玩、看展、巡礼 |
| 安全预算版 | 未成年人跨城/跨境、学校或商业活动 | 证件、住宿、年龄、夜间、水上、保险 |
| 终极版 | 正式咨询、产品策划、内容矩阵 | 稳妥短途、朋友记忆、进阶远行三套方案 |

## 能做什么

- 给高考后学生生成旅行灵感、活动清单和路线草案。
- 给家长生成安全、预算、证件、住宿和志愿填报避让清单。
- 给旅行社、城市营销、教育品牌设计考后活动和产品卖点。
- 给小红书、抖音、B 站生成选题、脚本、标题和镜头清单。
- 比较中国、日本、韩国、澳大利亚、欧美、拉美、印度等地区的毕业旅行场景。
- 把“考完后的成年预演”拆成可执行的咨询框架。

## 快速开始

```bash
git clone https://github.com/Byebyecandy/gaokao-travel-assistant-skill.git
cd gaokao-travel-assistant-skill/app
npm install
npm start
```

默认地址：

```text
http://localhost:5188
```

## API

启动本地 App 后可访问：

| Endpoint | 说明 |
| --- | --- |
| `GET /api/health` | 检查服务和调研数据是否加载 |
| `GET /api/versions` | 列出 6 个方法版本 |
| `GET /api/search?q=Schoolies` | 返回相关调研来源和实时搜索入口 |
| `POST /api/chat` | 生成旅行/活动方案 |
| `GET /openapi.json` | OpenAPI 3.1 描述 |
| `GET /ai-plugin.json` | 插件描述文件 |

示例请求：

```bash
curl -X POST http://localhost:5188/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "我在上海，高考刚结束，想和三个同学玩3天，预算2500元以内，想拍照吃东西不要太累",
    "version": "ultimate",
    "origin": "上海",
    "days": "3天",
    "budget": "2500元以内",
    "companions": "三个同学",
    "preferences": "拍照、美食、低强度、朋友告别",
    "constraints": "还要等查分和志愿填报"
  }'
```

## 项目结构

```text
.
├─ SKILL.md
├─ agents/
│  └─ openai.yaml
├─ app/
│  ├─ server.js
│  └─ public/
├─ assets/
│  ├─ brand/
│  └─ web/
├─ examples/
├─ package/
│  ├─ openapi.json
│  ├─ ai-plugin.json
│  └─ embed-example.html
└─ references/
   └─ research/
      ├─ global-graduation-travel.md
      ├─ source-check.md
      ├─ realtime-search.md
      └─ travel-modules.md
```

## 核验原则

本项目内置调研不是实时旅行数据库。真实出行前必须核验：

- 门票、酒店、交通和活动价格
- 景区、乐园和演出开放状态
- 身份证、护照、签证、通行证
- 未成年人入住、入场和监护规则
- 天气、海边、水上、夜间和医疗安全
- 查分、志愿填报和学校手续日期

来源强度已写入 [source-check.md](references/research/source-check.md)：高置信条目可作为主要案例，中低置信条目只能作为灵感或待核验线索。

## 设计定位

这个助手的核心不是“列景点”，而是识别考后真实需求：

- **松弛恢复**：从考试状态里退出来。
- **朋友告别**：把高中最后一段共同记忆留下。
- **家庭奖励**：给亲子关系一个低冲突缓冲区。
- **自主尝试**：第一次自己订票、查路线、做预算。
- **安全边界**：让自由不变成失控。

## License

[MIT](LICENSE)
