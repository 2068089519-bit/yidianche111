<template>
  <div class="home">
    <div class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">发现您的理想座驾</h1>
        <p class="hero-subtitle">精选全球优质车型，为您提供一站式购车服务</p>
        <div class="hero-actions">
          <button class="hero-btn primary" @click="goToCarSelect">立即选车</button>
          <button class="hero-btn secondary" @click="goToSecondhand">查看二手车</button>
        </div>
      </div>
      <div class="hero-image">
        <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Luxury%20cars%20showcase%20modern%20dealership%20professional%20photography&image_size=landscape_4_3" alt="汽车展示" />
      </div>
    </div>
    
    <div class="hot-models-section">
      <div class="section-header">
        <h2 class="section-title">🔥 热门在售车型</h2>
        <span class="section-more" @click="goToCarSelect">查看更多 →</span>
      </div>
      <div class="models-grid">
        <div 
          v-for="model in hotModels" 
          :key="model.id" 
          class="model-card"
          @click="goToDetail(model.id)"
        >
          <div class="model-image">
            <img :src="model.image" :alt="model.name" />
            <div class="model-tag" v-if="model.isNew">新车</div>
            <div class="model-tag hot-tag" v-if="model.isHot">热销</div>
          </div>
          <div class="model-info">
            <div class="model-name">{{ model.name }}</div>
            <div class="model-price">¥{{ model.price }}万起</div>
            <div class="model-tags">
              <span v-for="tag in model.tags" :key="tag" class="tag-item">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="ranking-section">
      <div class="section-header">
        <h2 class="section-title">🏆 热门车型排行榜</h2>
      </div>
      <div class="ranking-container">
        <div class="ranking-tabs">
          <div 
            v-for="(tab, index) in rankingTabs" 
            :key="index" 
            :class="['ranking-tab', { active: activeRankingTab === index }]"
            @click="switchRankingTab(index)"
          >{{ tab.name }}</div>
        </div>
        <div class="ranking-list-wrapper">
          <div class="ranking-list" :style="{ transform: `translateX(-${activeRankingTab * 100}%)` }">
            <div 
              v-for="tab in rankingTabs" 
              :key="tab.key" 
              class="ranking-column"
            >
              <div 
                v-for="(item, index) in tab.items" 
                :key="item.id" 
                class="ranking-item"
                @click="goToDetail(item.id)"
              >
                <div class="ranking-number" :class="{ top3: index < 3 }">{{ index + 1 }}</div>
                <div class="ranking-image">
                  <img :src="item.image" :alt="item.name" />
                </div>
                <div class="ranking-info">
                  <div class="ranking-name">{{ item.name }}</div>
                  <div class="ranking-price">¥{{ item.price }}万起</div>
                  <div class="ranking-stats">
                    <span class="stat-item">{{ item.sales }}辆/月</span>
                    <span class="stat-item">热度 {{ item.heat }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="news-section">
      <div class="section-header">
        <h2 class="section-title">📰 汽车行业新闻</h2>
        <span class="section-more">更多新闻 →</span>
      </div>
      <div class="news-grid">
        <div class="news-main">
          <div class="news-card large" @click="viewNews(mainNews)">
            <div class="news-image">
              <img :src="mainNews.image" :alt="mainNews.title" />
              <div class="news-category">{{ mainNews.category }}</div>
            </div>
            <div class="news-content">
              <h3 class="news-title">{{ mainNews.title }}</h3>
              <p class="news-summary">{{ mainNews.summary }}</p>
              <div class="news-meta">
                <span class="news-source">{{ mainNews.source }}</span>
                <span class="news-time">{{ mainNews.time }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="news-list">
          <div 
            v-for="news in otherNews" 
            :key="news.id" 
            class="news-card small"
            @click="viewNews(news)"
          >
            <div class="news-image">
              <img :src="news.image" :alt="news.title" />
              <div class="news-category small">{{ news.category }}</div>
            </div>
            <div class="news-content">
              <h4 class="news-title small">{{ news.title }}</h4>
              <div class="news-meta">
                <span class="news-source">{{ news.source }}</span>
                <span class="news-time">{{ news.time }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="quick-links-section">
      <div class="quick-links">
        <div class="quick-link-item" @click="goToCarSelect">
          <div class="link-icon">🚗</div>
          <div class="link-text">
            <div class="link-title">选车中心</div>
            <div class="link-desc">发现更多车型</div>
          </div>
          <div class="link-arrow">→</div>
        </div>
        <div class="quick-link-item" @click="goToSecondhand">
          <div class="link-icon">🚙</div>
          <div class="link-text">
            <div class="link-title">二手车</div>
            <div class="link-desc">超值二手车</div>
          </div>
          <div class="link-arrow">→</div>
        </div>
        <div class="quick-link-item" @click="goToRental">
          <div class="link-icon">🚐</div>
          <div class="link-text">
            <div class="link-title">租车服务</div>
            <div class="link-desc">便捷出行</div>
          </div>
          <div class="link-arrow">→</div>
        </div>
        <div class="quick-link-item">
          <div class="link-icon">💬</div>
          <div class="link-text">
            <div class="link-title">在线客服</div>
            <div class="link-desc">专业咨询</div>
          </div>
          <div class="link-arrow">→</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

interface HotModel {
  id: number;
  name: string;
  price: string;
  image: string;
  tags: string[];
  isNew: boolean;
  isHot: boolean;
}

interface RankingItem {
  id: number;
  name: string;
  price: string;
  image: string;
  sales: number;
  heat: number;
}

interface RankingTab {
  name: string;
  key: string;
  items: RankingItem[];
}

interface News {
  id: number;
  title: string;
  summary: string;
  image: string;
  category: string;
  source: string;
  time: string;
}

export default Vue.extend({
  name: "Home",
  data() {
    return {
      hotModels: [] as HotModel[],
      activeRankingTab: 0,
      rankingTabs: [] as RankingTab[],
      mainNews: null as News | null,
      otherNews: [] as News[]
    };
  },
  created() {
    this.initData();
  },
  methods: {
    initData() {
      this.hotModels = [
        {
          id: 1,
          name: "奔驰 E级",
          price: "43.68",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%20luxury%20sedan%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中大型车", "豪华"],
          isNew: false,
          isHot: true
        },
        {
          id: 2,
          name: "宝马 3系",
          price: "29.99",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%203%20Series%20sports%20sedan%20blue%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中型车", "运动"],
          isNew: true,
          isHot: true
        },
        {
          id: 3,
          name: "奥迪 A6L",
          price: "42.79",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%20executive%20sedan%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中大型车", "商务"],
          isNew: false,
          isHot: true
        },
        {
          id: 4,
          name: "丰田 凯美瑞",
          price: "17.98",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Camry%20family%20sedan%20silver%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中型车", "家用"],
          isNew: false,
          isHot: false
        }
      ];

      this.rankingTabs = [
        {
          name: "销量榜",
          key: "sales",
          items: [
            { id: 1, name: "奔驰 E级", price: "43.68", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%20luxury%20sedan%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 12580, heat: 98 },
            { id: 2, name: "宝马 3系", price: "29.99", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%203%20Series%20sports%20sedan%20blue%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 10890, heat: 95 },
            { id: 3, name: "奥迪 A6L", price: "42.79", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%20executive%20sedan%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 9560, heat: 92 },
            { id: 4, name: "丰田 凯美瑞", price: "17.98", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Camry%20family%20sedan%20silver%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 8750, heat: 88 },
            { id: 5, name: "本田 雅阁", price: "16.98", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honda%20Accord%20sedan%20red%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 7890, heat: 85 }
          ]
        },
        {
          name: "热度榜",
          key: "heat",
          items: [
            { id: 2, name: "宝马 3系", price: "29.99", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%203%20Series%20sports%20sedan%20blue%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 10890, heat: 99 },
            { id: 1, name: "奔驰 E级", price: "43.68", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%20luxury%20sedan%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 12580, heat: 97 },
            { id: 6, name: "特斯拉 Model 3", price: "26.14", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Tesla%20Model%203%20electric%20car%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 6540, heat: 96 },
            { id: 3, name: "奥迪 A6L", price: "42.79", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%20executive%20sedan%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 9560, heat: 93 },
            { id: 7, name: "理想 L7", price: "31.98", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Li%20Auto%20L7%20SUV%20silver%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 5890, heat: 91 }
          ]
        },
        {
          name: "口碑榜",
          key: "reviews",
          items: [
            { id: 1, name: "奔驰 E级", price: "43.68", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%20luxury%20sedan%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 12580, heat: 98 },
            { id: 4, name: "丰田 凯美瑞", price: "17.98", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Camry%20family%20sedan%20silver%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 8750, heat: 95 },
            { id: 2, name: "宝马 3系", price: "29.99", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%203%20Series%20sports%20sedan%20blue%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 10890, heat: 94 },
            { id: 5, name: "本田 雅阁", price: "16.98", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honda%20Accord%20sedan%20red%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 7890, heat: 92 },
            { id: 3, name: "奥迪 A6L", price: "42.79", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%20executive%20sedan%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3", sales: 9560, heat: 91 }
          ]
        }
      ];

      this.mainNews = {
        id: 1,
        title: "2024年北京车展盛大开幕，多款新能源车型首发亮相",
        summary: "2024年北京国际汽车展览会正式拉开帷幕，来自全球的汽车品牌带来了最新的产品和技术。其中，新能源车型成为本届车展的最大亮点，多款纯电和混动车型全球首发...",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beijing%20Auto%20Show%202024%20modern%20car%20exhibition%20professional%20photography&image_size=landscape_4_3",
        category: "行业动态",
        source: "汽车之家",
        time: "2小时前"
      };

      this.otherNews = [
        {
          id: 2,
          title: "特斯拉发布全新Model 3，续航提升至650公里",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Tesla%20Model%203%20new%20model%20electric%20car%20showcase%20professional%20photo&image_size=landscape_4_3",
          category: "新车发布",
          source: "易车网",
          time: "5小时前"
        },
        {
          id: 3,
          title: "奔驰E级中期改款发布，内饰科技感大幅提升",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%20facelift%202024%20luxury%20interior%20professional%20photo&image_size=landscape_4_3",
          category: "车型资讯",
          source: "懂车帝",
          time: "8小时前"
        },
        {
          id: 4,
          title: "油价调整窗口开启，预计下调0.3元/升",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Gas%20station%20fuel%20price%20sign%20modern%20photography&image_size=landscape_4_3",
          category: "政策法规",
          source: "财经网",
          time: "1天前"
        },
        {
          id: 5,
          title: "宝马X5国产版正式上市，起售价59.89万元",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%20X5%20SUV%202024%20model%20black%20color%20professional%20photo&image_size=landscape_4_3",
          category: "新车上市",
          source: "汽车之家",
          time: "1天前"
        }
      ];
    },
    switchRankingTab(index: number) {
      this.activeRankingTab = index;
    },
    goToCarSelect() {
      this.$router.push("/admin/carSelect");
    },
    goToSecondhand() {
      this.$router.push("/admin/secondhand");
    },
    goToRental() {
      this.$router.push("/admin/rental");
    },
    goToDetail(carId: number) {
      this.$router.push(`/admin/carDetail/${carId}`);
    },
    viewNews(news: News) {
      alert(`查看新闻：${news.title}`);
    }
  }
});
</script>

<style scoped>
.home {
  width: 100%;
  background: linear-gradient(180deg, #f5f7fa 0%, #e8ecf3 100%);
  min-height: 100%;
}

.hero-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  display: flex;
  align-items: center;
  gap: 40px;
}

.hero-content {
  flex: 1;
}

.hero-title {
  font-size: 42px;
  font-weight: 700;
  color: #333;
  margin-bottom: 15px;
  line-height: 1.3;
}

.hero-subtitle {
  font-size: 18px;
  color: #666;
  margin-bottom: 30px;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: 15px;
}

.hero-btn {
  padding: 14px 35px;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
}

.hero-btn.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.3);
}

.hero-btn.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
}

.hero-btn.secondary {
  background: white;
  color: #667eea;
  border: 2px solid #667eea;
}

.hero-btn.secondary:hover {
  background: #667eea;
  color: white;
}

.hero-image {
  flex: 1;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}

.hero-image img {
  width: 100%;
  height: 350px;
  object-fit: cover;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.section-title {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.section-more {
  font-size: 14px;
  color: #667eea;
  cursor: pointer;
  transition: color 0.3s;
}

.section-more:hover {
  color: #764ba2;
}

.hot-models-section,
.ranking-section,
.news-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  background: white;
  border-radius: 15px;
  margin-bottom: 30px;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.05);
}

.models-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.model-card {
  background: #f9fafc;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.model-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.15);
}

.model-image {
  width: 100%;
  height: 150px;
  position: relative;
  overflow: hidden;
}

.model-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.model-card:hover .model-image img {
  transform: scale(1.05);
}

.model-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 10px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  font-size: 12px;
  border-radius: 4px;
  font-weight: 500;
}

.model-tag.hot-tag {
  left: auto;
  right: 10px;
  background: linear-gradient(135deg, #ff6b6b 0%, #ffa500 100%);
}

.model-info {
  padding: 15px;
}

.model-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.model-price {
  font-size: 18px;
  font-weight: 700;
  color: #ff6565;
  margin-bottom: 10px;
}

.model-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.tag-item {
  padding: 3px 8px;
  background: #e8ecf3;
  border-radius: 4px;
  font-size: 12px;
  color: #666;
}

.ranking-container {
  background: #f9fafc;
  border-radius: 12px;
  overflow: hidden;
}

.ranking-tabs {
  display: flex;
  background: #e8ecf3;
  padding: 5px;
  gap: 5px;
}

.ranking-tab {
  flex: 1;
  padding: 12px 0;
  text-align: center;
  font-size: 15px;
  font-weight: 600;
  color: #666;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.3s;
}

.ranking-tab:hover {
  background: white;
}

.ranking-tab.active {
  background: white;
  color: #667eea;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.ranking-list-wrapper {
  overflow: hidden;
}

.ranking-list {
  display: flex;
  transition: transform 0.3s ease;
}

.ranking-column {
  min-width: 100%;
  padding: 15px;
}

.ranking-item {
  display: flex;
  align-items: center;
  padding: 15px;
  background: white;
  border-radius: 10px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: all 0.3s;
}

.ranking-item:hover {
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.1);
}

.ranking-number {
  width: 30px;
  height: 30px;
  background: #e8ecf3;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
  color: #666;
  margin-right: 15px;
}

.ranking-number.top3 {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.ranking-image {
  width: 80px;
  height: 55px;
  border-radius: 6px;
  overflow: hidden;
  margin-right: 15px;
}

.ranking-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ranking-info {
  flex: 1;
}

.ranking-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
}

.ranking-price {
  font-size: 14px;
  font-weight: 600;
  color: #ff6565;
  margin-bottom: 5px;
}

.ranking-stats {
  display: flex;
  gap: 15px;
}

.stat-item {
  font-size: 12px;
  color: #999;
}

.news-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.news-card {
  background: #f9fafc;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.news-card:hover {
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.15);
}

.news-card.large {
  grid-row: span 2;
}

.news-image {
  width: 100%;
  height: 200px;
  position: relative;
  overflow: hidden;
}

.news-card.small .news-image {
  height: 120px;
}

.news-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.news-card:hover .news-image img {
  transform: scale(1.05);
}

.news-category {
  position: absolute;
  bottom: 10px;
  left: 10px;
  padding: 4px 10px;
  background: rgba(102, 126, 234, 0.9);
  color: white;
  font-size: 12px;
  border-radius: 4px;
}

.news-content {
  padding: 15px;
}

.news-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
  line-height: 1.4;
}

.news-card.small .news-title {
  font-size: 14px;
  margin-bottom: 8px;
}

.news-summary {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 12px;
}

.news-meta {
  display: flex;
  gap: 15px;
}

.news-source,
.news-time {
  font-size: 12px;
  color: #999;
}

.quick-links-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px 40px;
}

.quick-links {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.quick-link-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.quick-link-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.15);
}

.link-icon {
  font-size: 32px;
}

.link-text {
  flex: 1;
}

.link-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 3px;
}

.link-desc {
  font-size: 13px;
  color: #999;
}

.link-arrow {
  font-size: 18px;
  color: #667eea;
}

.news-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.news-card.small {
  display: flex;
  flex-direction: row;
}

.news-card.small .news-image {
  width: 150px;
  flex-shrink: 0;
}

.news-card.small .news-content {
  flex: 1;
  padding: 12px;
}
</style>
