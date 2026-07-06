// src/data.js

// 城市資料（含日系風格的封面圖、羅馬拼音與一句介紹）
export const cities = [
  {
    slug: 'taipei',
    name: '台北',
    romaji: 'TAIPEI',
    tagline: '新舊交融的盆地之城',
    cover: 'https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'taichung',
    name: '台中',
    romaji: 'TAICHUNG',
    tagline: '慢步調的文化綠城',
    cover: 'https://images.unsplash.com/photo-1542640244-7e672d6cef4e?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'kaohsiung',
    name: '高雄',
    romaji: 'KAOHSIUNG',
    tagline: '海風吹拂的港都',
    cover: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=900&q=80',
  },
];

// 景點類型對應的中文與圖示
export const typeMeta = {
  food: { label: '美食', emoji: '🍜' },
  spots: { label: '景點', emoji: '⛩️' },
  culture: { label: '文化', emoji: '🎐' },
};

// 景點資料（含圖片與較完整的介紹）
export const travelData = [
  // 台北
  { id: '1', city: 'taipei', name: '永康牛肉麵', type: 'food',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    description: '台北老字號牛肉麵，紅燒湯頭濃郁回甘，肉質燉得軟嫩入味，是在地人從小吃到大的經典味道。' },
  { id: '2', city: 'taipei', name: '龍山寺', type: 'spots',
    image: 'https://images.unsplash.com/photo-1601823984263-b87b59798b70?auto=format&fit=crop&w=800&q=80',
    description: '萬華著名的傳統寺廟，香火鼎盛、雕梁畫棟，古典建築與裊裊香煙交織出濃厚的庶民信仰氛圍。' },
  { id: '3', city: 'taipei', name: '華山文創園區', type: 'culture',
    image: 'https://images.unsplash.com/photo-1545048702-79362596cdc9?auto=format&fit=crop&w=800&q=80',
    description: '由舊酒廠改造的藝文空間，匯集展覽、選物店與文青咖啡廳，是散步、看展與放鬆的好去處。' },
  { id: '7', city: 'taipei', name: '富錦街漫步', type: 'culture',
    image: 'https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&w=800&q=80',
    description: '綠樹成蔭的靜謐街區，藏著許多日系選物店與咖啡館，最適合悠閒地邊走邊逛。' },

  // 台中
  { id: '4', city: 'taichung', name: '逢甲夜市', type: 'food',
    image: 'https://images.unsplash.com/photo-1533777324565-a040eb52facd?auto=format&fit=crop&w=800&q=80',
    description: '台灣人氣夜市之一，創新小吃與排隊美食林立，從鹹酥雞到日式可麗餅應有盡有。' },
  { id: '5', city: 'taichung', name: '高美濕地', type: 'spots',
    image: 'https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?auto=format&fit=crop&w=800&q=80',
    description: '絕美的夕陽與風車海岸線，退潮時的水面倒映天空，是生態保育與攝影愛好者的聖地。' },
  { id: '8', city: 'taichung', name: '審計新村', type: 'culture',
    image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80',
    description: '老宿舍群改造的文創聚落，文青小店與市集交織，巷弄間充滿懷舊與設計感。' },

  // 高雄
  { id: '6', city: 'kaohsiung', name: '駁二藝術特區', type: 'culture',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&w=800&q=80',
    description: '由老倉庫群改造的藝文基地，巨型裝置藝術與海港景色相伴，騎單車漫遊最是愜意。' },
  { id: '9', city: 'kaohsiung', name: '蓮池潭', type: 'spots',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=800&q=80',
    description: '湖畔的龍虎塔色彩鮮明，環潭步道與廟宇倒映水面，是高雄經典的湖光寺景。' },
  { id: '10', city: 'kaohsiung', name: '鹽埕老街美食', type: 'food',
    image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80',
    description: '充滿懷舊氣息的老城區，隱藏著古早味冰品、湯品與小吃，是港都的庶民美食寶庫。' },
];
