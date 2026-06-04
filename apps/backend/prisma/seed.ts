import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // ─── 公司信息 ───
  await prisma.company.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: '上海影与达科技有限公司',
      nameEn: 'Shanghai YingYuDa Technology Co., Ltd.',
      shortDesc: '独立开发工作室，专注于移动端工具类产品的设计、开发与技术支持。覆盖教育、效率、生活服务等方向，帮助客户将创意落地为实用的小工具。',
      address: '上海市浦东新区金杨六街坊35幢402室',
      email: 'z1309014381@gmail.com',
      icp: '',
    },
  });

  // ─── 项目/产品 ───
  const projects = [
    {
      name: '漫语町',
      nameEn: 'ManYu',
      tagline: '英语口语训练 App',
      description:
        '沉浸式英语输出训练 App，通过场景化学习、AI 口语纠错、互动剧本和沉浸式探索，帮助学习者从「看得懂」真正练到「说得出」。',
      logoUrl: 'https://hope.lourd.top:3605/logo.png',
      supportUrl: 'https://hope.lourd.top:3605/support',
      marketingUrl: 'https://hope.lourd.top:3605',
      appStoreUrl: '',
      googlePlayUrl: '',
      githubUrl: '',
      siteUrl: '',
      tags: ['AI 口语纠错', 'Chunk 学习法', '互动剧本', '沉浸探索'],
      platform: ['iOS', 'Android'],
      sortOrder: 1,
    },
    {
      name: 'Hope · 佳麦',
      nameEn: 'Hope',
      tagline: '社区组织阅读管理平台',
      description:
        '专为社区组织内部人员设计的阅读管理平台，提供阅读本管理、即时聊天、文件共享与管理等功能，帮助组织高效协作与知识沉淀。',
      logoUrl: '',
      supportUrl: 'https://hope.lourd.top:8443',
      marketingUrl: 'https://hope.lourd.top:8443',
      appStoreUrl: '',
      googlePlayUrl: '',
      githubUrl: 'https://github.com/kirohuji/hope-front',
      siteUrl: 'https://hope.lourd.top:8443',
      tags: ['阅读本管理', '即时聊天', '文件管理', '多端支持'],
      platform: ['Web'],
      sortOrder: 2,
    },
  ];

  for (const project of projects) {
    await prisma.project.create({ data: project });
  }

  // ─── 服务能力 ───
  const services = [
    {
      title: '移动端开发',
      description:
        'iOS / Android 原生与跨平台（Capacitor、React Native）App 开发，覆盖从 UI 设计到 App Store / Google Play 上架全流程。',
      iconName: 'Smartphone',
      sortOrder: 1,
    },
    {
      title: 'PC 端 & Web 开发',
      description:
        'React / Vue 技术栈的 Web 应用与桌面端开发，支持管理后台、数据看板、SaaS 平台等企业级项目。',
      iconName: 'Monitor',
      sortOrder: 2,
    },
    {
      title: '从 0 到部署上线',
      description:
        '需求梳理 → 原型设计 → 前后端开发 → 服务器部署 → 运维监控，一站式承包，客户只需确认需求与验收。',
      iconName: 'Rocket',
      sortOrder: 3,
    },
    {
      title: '技术咨询与维护',
      description:
        '现有项目技术评估、架构优化、Bug 修复与长期维护，帮助客户以最低成本保持产品健康迭代。',
      iconName: 'Wrench',
      sortOrder: 4,
    },
  ];

  for (const service of services) {
    await prisma.service.create({ data: service });
  }

  // ─── 团队成员 ───
  await prisma.teamMember.create({
    data: {
      name: '郑勇达',
      role: '创始人 & 全栈开发',
      description:
        '独立开发者，负责产品设计、前后端开发与项目交付。热爱用技术将创意变成可用的产品，享受从 0 到 1 的创造过程。',
      sortOrder: 1,
    },
  });

  console.log('✅ Seed data created successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
