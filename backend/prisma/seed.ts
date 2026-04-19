import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌸 开始生成并播种高端花卉核心数据库...');
  await prisma.flower.deleteMany({});

  const premiumFlowers = [
    {
      id: 'F001',
      category: 'rare',
      name: '芬兰进口香槟玫瑰',
      latinName: "Rosa 'Cappuccino'",
      price: 298,
      stock: 28,
      description: '源自北欧的奢华玫瑰，花瓣具有独特的渐变色彩，从深棕到浅金的完美过渡，寓意着永恒的优雅与华贵。每朵花经过精心培育，具有极强的观赏价值与收藏意义。',
      latinDescription: 'Premium imported rose from Finland with gradient petals transitioning from deep brown to soft gold.',
      image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd94188?w=800&q=80',
      careTips: '每日更换蒸馏水，45°角斜剪根部，保持15-20°C恒定温度，避免风吹与阳光直射。每两天修剪周边叶片，延长花期至14-18天。',
      tags: JSON.stringify(['进口花材', '渐变色系', '花期14-18天', '高级定制']),
    },
    {
      id: 'F002',
      category: 'premium',
      name: '英国大卫·奥斯汀玫瑰',
      latinName: "Rosa 'Lady of Shalott'",
      price: 328,
      stock: 15,
      description: '英国古典园艺大师大卫·奥斯汀的杰作，集传统玫瑰的完美外形与现代月季的花期优势于一身，花型呈怀旧杯状，色泽从深橙逐渐晕染为粉红，香气馥郁持久。',
      latinDescription: 'British David Austin masterpiece combining classic rose form with modern bloom characteristics.',
      image: 'https://images.unsplash.com/photo-1551721548-c2c89b5b2ce4?w=800&q=80',
      careTips: '喜好微酸性水质，建议使用雨水或矿泉水。花瓶应放置在15-18°C的阴凉处，每3天更换清水，花茎需45°角斜切。',
      tags: JSON.stringify(['英国古典品种', '杂交茶玫瑰', '香气浓郁', '怀旧风格']),
    }
  ];

  for (const flower of premiumFlowers) {
      await prisma.flower.create({
          data: flower
      });
  }

  console.log(`✅ 成功写入世界级高端花卉！`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
