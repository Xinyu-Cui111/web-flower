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
      image: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Rose.A.Mailend1.jpg',
      careTips: '每日更换蒸馏水，45°角斜剪根部，保持15-20°C恒定温度，避免风吹与阳光直射。每两天修剪周边叶片，延长花期至14-18天。',
      tags: JSON.stringify(['进口花材', '渐变色系', '高级定制']),
    },
    {
      id: 'F002',
      category: 'premium',
      name: '英国奥斯汀玫瑰',
      latinName: "Rosa 'Lady of Shalott'",
      price: 328,
      stock: 15,
      description: '英国古典园艺大师大卫·奥斯汀的杰作，集传统玫瑰的完美外形与现代月季的花期优势于一身，花型呈怀旧杯状，色泽从深橙逐渐晕染为粉红，香气馥郁持久。',
      latinDescription: 'British David Austin masterpiece combining classic rose form with modern bloom characteristics.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Rosa_Lady_of_Shalott_2019-06-05_8388.jpg',
      careTips: '喜好微酸性水质，建议使用雨水或矿泉水。花瓶应放置在15-18°C的阴凉处，每3天更换清水，花茎需45°角斜切。',
      tags: JSON.stringify(['杂交茶玫瑰', '香气浓郁', '怀旧风格']),
    },
    {
      id: 'F003',
      category: 'premium',
      name: '荷兰库肯霍夫郁金香',
      latinName: "Tulipa 'Kukenhof'",
      price: 188,
      stock: 50,
      description: '在无尽的春日里绽放的荷兰国宝级郁金香，杯状花冠挺拔而优雅，宛如酒杯般盛载着晨露。适合点缀简约现代的家居空间，带来一抹清新的生机。',
      latinDescription: 'Dutch national treasure tulip blooming in endless spring, with a tall and elegant cup-shaped corolla.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/9/9e/%D7%A6%D7%91%D7%A2%D7%95%D7%A0%D7%99%D7%9D.JPG',
      careTips: '郁金香喜凉，必须使用冰水养护，并在水中加入少量营养液。水位不要超过花瓶1/3，定期修剪末端。',
      tags: JSON.stringify(['春日限定', '清新优雅', '家居点缀']),
    },
    {
      id: 'F004',
      category: 'rare',
      name: '极地白幽灵蝴蝶兰',
      latinName: "Phalaenopsis amabilis 'Ghost'",
      price: 580,
      stock: 8,
      description: '罕见纯白无瑕的顶级蝴蝶兰品种，花瓣犹如白玉般温润透亮，带有微弱的光泽。犹如林间翩翩起舞的白碟，象征纯洁无垢的爱情与高尚的品格。',
      latinDescription: 'Rare pure white top-tier Phalaenopsis orchid variety, with petals as warm and translucent as white jade.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/5/59/Phalaenopsis_amabilis_Orchi_198.jpg',
      careTips: '需要高湿度和通风良好的环境，避免直射阳光。切勿将水直接喷洒在花朵上，仅需保持根部水苔微润。',
      tags: JSON.stringify(['极致纯白', '高雅珍稀', '极长花期']),
    },
    {
      id: 'F005',
      category: 'standard',
      name: '粉红回忆洋桔梗',
      latinName: "Eustoma grandiflorum 'Pink'",
      price: 128,
      stock: 45,
      description: '层层叠叠的褶皱花瓣如同精致的裙摆，呈现温柔的烟粉色。洋桔梗代表不变的爱，其轻盈的姿态不仅能软化空间线条，还能带来浪漫柔和的氛围。',
      latinDescription: 'Layers of ruffled petals resembling delicate skirts, presenting a gentle smoky pink hue.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Lisianthus_2025.jpg',
      careTips: '茎干较软，需使用高瓶支撑。清理没入水中的叶片防止腐烂，每两日换水并使用保鲜剂。',
      tags: JSON.stringify(['温柔浪漫', '层次丰富', '百搭花材']),
    },
    {
      id: 'F006',
      category: 'premium',
      name: '初雪重瓣芍药',
      latinName: "Paeonia lactiflora 'First Snow'",
      price: 258,
      stock: 20,
      description: '花中宰相的惊艳之作，大花径的重瓣芍药在绽放时如云霞般繁复华丽。雪白的花瓣偶尔透出一抹极其轻盈的嫣红，散发着甜美而不腻的清香。',
      latinDescription: 'Stunning work of the "Prime Minister of Flowers", large double-flowered peony blooming like clouds.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Lactiflora1b.UME.jpg',
      careTips: '芍药花期较短但极为绚烂，需放置于凉爽处减缓开放速度。深水养护，添加营养液可使其完全绽放。',
      tags: JSON.stringify(['繁复华丽', '花中宰相', '甜美清香']),
    },
    {
      id: 'F007',
      category: 'rare',
      name: '深海蓝星绣球',
      latinName: "Hydrangea macrophylla 'Deep Blue'",
      price: 198,
      stock: 30,
      description: '如浩瀚星空般深邃的蓝色绣球，花球硕大饱满。神秘的色彩带来宁静与深远的视觉感受，是极佳的视觉焦点，象征着希望与美满。',
      latinDescription: 'Deep blue hydrangea as profound as the vast starry sky, with large and plump florets.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/21/%28Natural%29_Hydrangea_macrophylla%2C_Iwafune%2C_Isumi%2C_Chiba%2C_Japan_2.jpg',
      careTips: '绣球极度喜水，必须每日换水。如果花朵出现脱水萎蔫，可将整朵花头浸泡在水中10-15分钟进行急救。',
      tags: JSON.stringify(['深邃色彩', '体积硕大', '神秘宁静']),
    },
    {
      id: 'F008',
      category: 'standard',
      name: '普罗旺斯白百合',
      latinName: "Lilium candidum 'Provence'",
      price: 158,
      stock: 40,
      description: '线条流利优美的高雅百合，散发着自然清新的香气。洁白无瑕的花朵不仅提升空间的纯净度，更代表着百年好合的美好祝愿。',
      latinDescription: 'Elegant lily with smooth and beautiful lines, emitting a natural and fresh fragrance.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/ShoshanTzachor-2-wiki-Zachi-Evenor.jpg',
      careTips: '花盛开后务必摘除花蕊的花粉，避免沾染花瓣或衣物。勤换水可保证花期长达两周。',
      tags: JSON.stringify(['高雅纯净', '百年好合', '清新香气']),
    }
  ];

  for (const flower of premiumFlowers) {
    await prisma.flower.create({
      data: flower
    });
  }

  console.log(`✅ 成功写入 ${premiumFlowers.length} 款世界级高端花卉！`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
