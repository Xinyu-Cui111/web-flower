const fs = require('fs');

let seedTs = fs.readFileSync('prisma/seed.ts', 'utf-8');

const map = {
  'F001': 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Rosa_%27Tuscany_Superb%27.jpg',
  'F002': 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Rosa_Lady_of_Shalott_2019-06-05_8388.jpg',
  'F003': 'https://upload.wikimedia.org/wikipedia/commons/9/9e/%D7%A6%D7%91%D7%A2%D7%95%D7%A0%D7%99%D7%9D.JPG',
  'F004': 'https://upload.wikimedia.org/wikipedia/commons/5/59/Phalaenopsis_amabilis_Orchi_198.jpg',
  'F005': 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Lisianthus_2025.jpg',
  'F006': 'https://upload.wikimedia.org/wikipedia/commons/b/be/Lactiflora1b.UME.jpg',
  'F007': 'https://upload.wikimedia.org/wikipedia/commons/2/21/%28Natural%29_Hydrangea_macrophylla%2C_Iwafune%2C_Isumi%2C_Chiba%2C_Japan_2.jpg',
  'F008': 'https://upload.wikimedia.org/wikipedia/commons/c/cc/ShoshanTzachor-2-wiki-Zachi-Evenor.jpg'
};

for (const id in map) {
  const regex = new RegExp(`(id: '${id}',(?:.|\\n)*?image: ')[^']*(')`);
  seedTs = seedTs.replace(regex, `$1${map[id]}$2`);
}

fs.writeFileSync('prisma/seed.ts', seedTs);
