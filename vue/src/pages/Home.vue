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
        <img src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop" alt="汽车展示" />
      </div>
    </div>
    
    <div class="flash-sale-section">
      <div class="section-header">
        <h2 class="section-title">⏰ 限时优惠</h2>
        <div class="countdown">
          <span class="countdown-label">距结束还有</span>
          <div class="countdown-numbers">
            <span class="countdown-item"><span class="countdown-num">{{ countdown.days }}</span><span class="countdown-label-sm">天</span></span>
            <span class="countdown-sep">:</span>
            <span class="countdown-item"><span class="countdown-num">{{ countdown.hours }}</span><span class="countdown-label-sm">时</span></span>
            <span class="countdown-sep">:</span>
            <span class="countdown-item"><span class="countdown-num">{{ countdown.minutes }}</span><span class="countdown-label-sm">分</span></span>
            <span class="countdown-sep">:</span>
            <span class="countdown-item"><span class="countdown-num">{{ countdown.seconds }}</span><span class="countdown-label-sm">秒</span></span>
          </div>
        </div>
      </div>
      <div class="flash-sale-grid">
        <div 
          v-for="item in flashSaleItems" 
          :key="item.id" 
          class="flash-sale-card"
          @click="goToDetail(item.carId)"
        >
          <div class="flash-sale-badge">限时特价</div>
          <div class="flash-sale-image">
            <img :src="item.images[0]" :alt="item.name" />
            <div class="discount-badge">-{{ item.discountPercent }}%</div>
          </div>
          <div class="flash-sale-info">
            <div class="flash-sale-name">{{ item.name }}</div>
            <div class="flash-sale-original-price">指导价 ¥{{ item.originalPrice }}万</div>
            <div class="flash-sale-price">
              <span class="price-currency">¥</span>
              <span class="price-value">{{ item.salePrice }}</span>
              <span class="price-unit">万起</span>
            </div>
            <div class="flash-sale-save">
              <span class="save-label">节省</span>
              <span class="save-value">¥{{ item.saveAmount }}万</span>
            </div>
            <div class="flash-sale-progress">
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: item.soldPercent + '%' }"></div>
              </div>
              <span class="progress-text">已售 {{ item.soldPercent }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="price-drop-section">
      <div class="section-header">
        <h2 class="section-title">📉 降价通知</h2>
        <span class="section-more" @click="goToCarSelect">查看更多降价车型 →</span>
      </div>
      <div class="price-drop-grid">
        <div 
          v-for="item in priceDropItems" 
          :key="item.id" 
          class="price-drop-card"
          @click="goToDetail(item.carId)"
        >
          <div class="price-drop-image">
            <img :src="item.images[0]" :alt="item.name" />
            <div class="price-drop-tag">降价</div>
          </div>
          <div class="price-drop-info">
            <div class="price-drop-name">{{ item.name }}</div>
            <div class="price-drop-specs">{{ item.specs }}</div>
            <div class="price-drop-price">
              <span class="current-price">¥{{ item.currentPrice }}万</span>
              <span class="original-price-strike">¥{{ item.previousPrice }}万</span>
            </div>
            <div class="price-drop-amount">
              <span class="drop-arrow">↓</span>
              <span class="drop-value">降价 ¥{{ item.dropAmount }}万</span>
            </div>
          </div>
        </div>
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
            <img :src="model.images[0]" :alt="model.name" />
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
    
    <div class="promo-banner-section">
      <div class="promo-banners">
        <div class="promo-banner large" @click="goToCarSelect">
          <div class="promo-content">
            <div class="promo-label">新车上市</div>
            <h3 class="promo-title">全新奔驰 E级 震撼上市</h3>
            <p class="promo-desc">豪华升级，智能科技全面提升</p>
            <div class="promo-price">
              <span class="promo-price-label">指导价</span>
              <span class="promo-price-value">¥43.68万起</span>
            </div>
          </div>
          <div class="promo-image">
            <img src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=600&h=400&fit=crop" alt="奔驰 E级" />
          </div>
        </div>
        <div class="promo-banner small" @click="goToSecondhand">
          <div class="promo-content">
            <div class="promo-label">超值推荐</div>
            <h3 class="promo-title">精选二手车</h3>
            <p class="promo-desc">专业检测，品质保证</p>
            <div class="promo-price-small">
              <span>最低</span>
              <span class="price-highlight">¥5.8万</span>
            </div>
          </div>
        </div>
        <div class="promo-banner small rental" @click="goToRental">
          <div class="promo-content">
            <div class="promo-label">便捷出行</div>
            <h3 class="promo-title">租车服务</h3>
            <p class="promo-desc">日租月租，灵活选择</p>
            <div class="promo-price-small">
              <span>首日特惠</span>
              <span class="price-highlight">5折起</span>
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
                  <img :src="item.images[0]" :alt="item.name" />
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
        <div class="quick-link-item" @click="openCustomerService">
          <div class="link-icon">💬</div>
          <div class="link-text">
            <div class="link-title">在线客服</div>
            <div class="link-desc">专业咨询</div>
          </div>
          <div class="link-arrow">→</div>
        </div>
      </div>
    </div>
    
    <CustomerService :visible.sync="showCustomerService" />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import CustomerService from "../compoents/CustomerService.vue";

interface HotModel {
  id: number;
  name: string;
  price: string;
  images: string[];
  tags: string[];
  isNew: boolean;
  isHot: boolean;
}

interface FlashSaleItem {
  id: number;
  carId: number;
  name: string;
  images: string[];
  originalPrice: string;
  salePrice: string;
  discountPercent: number;
  saveAmount: string;
  soldPercent: number;
}

interface PriceDropItem {
  id: number;
  carId: number;
  name: string;
  images: string[];
  specs: string;
  currentPrice: string;
  previousPrice: string;
  dropAmount: string;
}

interface RankingItem {
  id: number;
  name: string;
  price: string;
  images: string[];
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

interface Countdown {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export default Vue.extend({
  name: "Home",
  components: {
    CustomerService
  },
  data() {
    return {
      showCustomerService: false,
      countdown: {
        days: "03",
        hours: "12",
        minutes: "45",
        seconds: "30"
      } as Countdown,
      countdownTimer: null as number | null,
      hotModels: [] as HotModel[],
      flashSaleItems: [] as FlashSaleItem[],
      priceDropItems: [] as PriceDropItem[],
      activeRankingTab: 0,
      rankingTabs: [] as RankingTab[],
      mainNews: null as News | null,
      otherNews: [] as News[]
    };
  },
  created() {
    this.initData();
    this.startCountdown();
  },
  beforeDestroy() {
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
    }
  },
  methods: {
    startCountdown() {
      let totalSeconds = 3 * 24 * 60 * 60 + 12 * 60 * 60 + 45 * 60 + 30;
      
      this.countdownTimer = window.setInterval(() => {
        totalSeconds--;
        if (totalSeconds <= 0) {
          totalSeconds = 0;
          if (this.countdownTimer) {
            clearInterval(this.countdownTimer);
          }
        }
        
        const days = Math.floor(totalSeconds / (24 * 60 * 60));
        const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
        const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
        const seconds = totalSeconds % 60;
        
        this.countdown = {
          days: days.toString().padStart(2, "0"),
          hours: hours.toString().padStart(2, "0"),
          minutes: minutes.toString().padStart(2, "0"),
          seconds: seconds.toString().padStart(2, "0")
        };
      }, 1000);
    },
    initData() {
      this.hotModels = [
        {
          id: 1,
          name: "奔驰 E级",
          price: "43.68",
          images: [
            "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop"
          ],
          tags: ["中大型车", "豪华"],
          isNew: false,
          isHot: true
        },
        {
          id: 2,
          name: "宝马 3系",
          price: "29.99",
          images: [
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop"
          ],
          tags: ["中型车", "运动"],
          isNew: true,
          isHot: true
        },
        {
          id: 3,
          name: "奥迪 A6L",
          price: "42.79",
          images: [
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1559416027-2016e3eb47df?w=800&h=600&fit=crop"
          ],
          tags: ["中大型车", "商务"],
          isNew: false,
          isHot: true
        },
        {
          id: 4,
          name: "丰田 凯美瑞",
          price: "17.98",
          images: [
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&h=600&fit=crop"
          ],
          tags: ["中型车", "家用"],
          isNew: false,
          isHot: false
        }
      ];

      this.flashSaleItems = [
        {
          id: 1,
          carId: 2,
          name: "宝马 3系 2024款",
          images: [
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop"
          ],
          originalPrice: "32.99",
          salePrice: "29.99",
          discountPercent: 9,
          saveAmount: "3.00",
          soldPercent: 78
        },
        {
          id: 2,
          carId: 4,
          name: "丰田 凯美瑞 豪华版",
          images: [
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&h=600&fit=crop"
          ],
          originalPrice: "19.98",
          salePrice: "17.98",
          discountPercent: 10,
          saveAmount: "2.00",
          soldPercent: 65
        },
        {
          id: 3,
          carId: 9,
          name: "奥迪 A4L 时尚型",
          images: [
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1559416027-2016e3eb47df?w=800&h=600&fit=crop"
          ],
          originalPrice: "32.18",
          salePrice: "30.68",
          discountPercent: 5,
          saveAmount: "1.50",
          soldPercent: 42
        },
        {
          id: 4,
          carId: 5,
          name: "奔驰 C级 运动版",
          images: [
            "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop"
          ],
          originalPrice: "34.52",
          salePrice: "32.52",
          discountPercent: 6,
          saveAmount: "2.00",
          soldPercent: 55
        }
      ];

      this.priceDropItems = [
        {
          id: 1,
          carId: 1,
          name: "奔驰 E级 改款",
          images: [
            "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop"
          ],
          specs: "2.0T 自动 豪华型",
          currentPrice: "43.68",
          previousPrice: "45.28",
          dropAmount: "1.60"
        },
        {
          id: 2,
          carId: 3,
          name: "奥迪 A6L 臻选",
          images: [
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1559416027-2016e3eb47df?w=800&h=600&fit=crop"
          ],
          specs: "3.0T 自动 豪华型",
          currentPrice: "55.38",
          previousPrice: "57.38",
          dropAmount: "2.00"
        },
        {
          id: 3,
          carId: 7,
          name: "宝马 5系 行政版",
          images: [
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop"
          ],
          specs: "2.0T 自动 尊享型",
          currentPrice: "47.55",
          previousPrice: "49.55",
          dropAmount: "2.00"
        }
      ];

      this.rankingTabs = [
        {
          name: "销量榜",
          key: "sales",
          items: [
            { id: 1, name: "奔驰 E级", price: "43.68", images: ["https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop"], sales: 12580, heat: 98 },
            { id: 2, name: "宝马 3系", price: "29.99", images: ["https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=800&h=600&fit=crop"], sales: 10890, heat: 95 },
            { id: 3, name: "奥迪 A6L", price: "42.79", images: ["https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop"], sales: 9560, heat: 92 },
            { id: 4, name: "丰田 凯美瑞", price: "17.98", images: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=600&fit=crop"], sales: 8750, heat: 88 }
          ]
        },
        {
          name: "热度榜",
          key: "heat",
          items: [
            { id: 2, name: "宝马 3系", price: "29.99", images: ["https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=800&h=600&fit=crop"], sales: 10890, heat: 99 },
            { id: 1, name: "奔驰 E级", price: "43.68", images: ["https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop"], sales: 12580, heat: 97 },
            { id: 3, name: "奥迪 A6L", price: "42.79", images: ["https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop"], sales: 9560, heat: 93 },
            { id: 4, name: "丰田 凯美瑞", price: "17.98", images: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=600&fit=crop"], sales: 8750, heat: 88 }
          ]
        },
        {
          name: "口碑榜",
          key: "reviews",
          items: [
            { id: 1, name: "奔驰 E级", price: "43.68", images: ["https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop"], sales: 12580, heat: 98 },
            { id: 4, name: "丰田 凯美瑞", price: "17.98", images: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=600&fit=crop"], sales: 8750, heat: 95 },
            { id: 2, name: "宝马 3系", price: "29.99", images: ["https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=800&h=600&fit=crop"], sales: 10890, heat: 94 },
            { id: 3, name: "奥迪 A6L", price: "42.79", images: ["https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop"], sales: 9560, heat: 91 }
          ]
        }
      ];

      this.mainNews = {
        id: 1,
        title: "2024年北京车展盛大开幕，多款新能源车型首发亮相",
        summary: "2024年北京国际汽车展览会正式拉开帷幕，来自全球的汽车品牌带来了最新的产品和技术。其中，新能源车型成为本届车展的最大亮点，多款纯电和混动车型全球首发...",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=600&fit=crop",
        category: "行业动态",
        source: "汽车之家",
        time: "2小时前"
      };

      this.otherNews = [
        {
          id: 2,
          title: "全新智能驾驶系统发布，自动驾驶再升级",
          image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop",
          category: "技术动态",
          source: "易车网",
          time: "5小时前"
        },
        {
          id: 3,
          title: "奔驰E级中期改款发布，内饰科技感大幅提升",
          image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=600&fit=crop",
          category: "车型资讯",
          source: "懂车帝",
          time: "8小时前"
        },
        {
          id: 4,
          title: "新能源补贴政策延续，购车优惠持续",
          image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=600&fit=crop",
          category: "政策法规",
          source: "财经网",
          time: "1天前"
        },
        {
          id: 5,
          title: "豪华品牌价格战持续，多款车型降价促销",
          image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop",
          category: "市场动态",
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
    },
    openCustomerService() {
      this.showCustomerService = true;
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
  display: flex;
  align-items: center;
  gap: 10px;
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

.flash-sale-section {
  max-width: 1200px;
  margin: 0 auto 30px;
  padding: 30px 20px;
  background: linear-gradient(135deg, #ff6b6b 0%, #ff8e53 100%);
  border-radius: 15px;
  box-shadow: 0 10px 40px rgba(255, 107, 107, 0.2);
}

.flash-sale-section .section-title {
  color: white;
}

.countdown {
  display: flex;
  align-items: center;
  gap: 15px;
}

.countdown-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
}

.countdown-numbers {
  display: flex;
  align-items: center;
  gap: 5px;
}

.countdown-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(255, 255, 255, 0.2);
  padding: 5px 10px;
  border-radius: 6px;
}

.countdown-num {
  font-size: 20px;
  font-weight: 700;
  color: white;
  line-height: 1.2;
}

.countdown-label-sm {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.8);
}

.countdown-sep {
  font-size: 18px;
  font-weight: 700;
  color: white;
}

.flash-sale-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-top: 25px;
}

.flash-sale-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
}

.flash-sale-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

.flash-sale-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 5px 12px;
  background: linear-gradient(135deg, #ff6b6b 0%, #ff8e53 100%);
  color: white;
  font-size: 12px;
  font-weight: 600;
  border-radius: 4px;
  z-index: 10;
}

.flash-sale-image {
  width: 100%;
  height: 140px;
  position: relative;
  overflow: hidden;
}

.flash-sale-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.flash-sale-card:hover .flash-sale-image img {
  transform: scale(1.05);
}

.discount-badge {
  position: absolute;
  bottom: 10px;
  right: 10px;
  padding: 5px 10px;
  background: #ff6b6b;
  color: white;
  font-size: 14px;
  font-weight: 700;
  border-radius: 4px;
}

.flash-sale-info {
  padding: 15px;
}

.flash-sale-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.flash-sale-original-price {
  font-size: 12px;
  color: #999;
  text-decoration: line-through;
  margin-bottom: 5px;
}

.flash-sale-price {
  display: flex;
  align-items: baseline;
  gap: 3px;
  margin-bottom: 8px;
}

.price-currency {
  font-size: 14px;
  color: #ff6b6b;
  font-weight: 600;
}

.price-value {
  font-size: 22px;
  color: #ff6b6b;
  font-weight: 700;
}

.price-unit {
  font-size: 12px;
  color: #ff6b6b;
  font-weight: 500;
}

.flash-sale-save {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 10px;
}

.save-label {
  font-size: 12px;
  color: #666;
}

.save-value {
  font-size: 13px;
  color: #ff6b6b;
  font-weight: 600;
}

.flash-sale-progress {
  display: flex;
  align-items: center;
  gap: 10px;
}

.progress-bar {
  flex: 1;
  height: 6px;
  background: #f0f0f0;
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #ff6b6b 0%, #ff8e53 100%);
  border-radius: 3px;
  transition: width 0.3s;
}

.progress-text {
  font-size: 11px;
  color: #ff6b6b;
  font-weight: 500;
}

.price-drop-section {
  max-width: 1200px;
  margin: 0 auto 30px;
  padding: 30px 20px;
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

.price-drop-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.price-drop-card {
  display: flex;
  background: #f9fafc;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.price-drop-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.15);
}

.price-drop-image {
  width: 160px;
  height: 120px;
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
}

.price-drop-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.price-drop-card:hover .price-drop-image img {
  transform: scale(1.05);
}

.price-drop-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 3px 8px;
  background: #4ade80;
  color: white;
  font-size: 11px;
  font-weight: 600;
  border-radius: 3px;
}

.price-drop-info {
  flex: 1;
  padding: 15px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.price-drop-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
}

.price-drop-specs {
  font-size: 12px;
  color: #999;
  margin-bottom: 8px;
}

.price-drop-price {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 8px;
}

.current-price {
  font-size: 18px;
  color: #ff6b6b;
  font-weight: 700;
}

.original-price-strike {
  font-size: 13px;
  color: #999;
  text-decoration: line-through;
}

.price-drop-amount {
  display: flex;
  align-items: center;
  gap: 5px;
}

.drop-arrow {
  font-size: 14px;
  color: #4ade80;
}

.drop-value {
  font-size: 13px;
  color: #4ade80;
  font-weight: 600;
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
  color: #ff6565;
  font-weight: 700;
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
  border-radius: 15px;
  font-size: 12px;
  color: #666;
}

.promo-banner-section {
  max-width: 1200px;
  margin: 0 auto 30px;
  padding: 0 20px;
}

.promo-banners {
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-rows: repeat(2, 1fr);
  gap: 20px;
}

.promo-banner {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 15px;
  padding: 25px;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
}

.promo-banner:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
}

.promo-banner.large {
  grid-row: span 2;
  display: flex;
  align-items: center;
  gap: 20px;
}

.promo-banner.small {
  padding: 20px;
}

.promo-banner.rental {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
}

.promo-content {
  flex: 1;
  color: white;
  position: relative;
  z-index: 2;
}

.promo-label {
  display: inline-block;
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  font-size: 12px;
  margin-bottom: 10px;
}

.promo-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 8px;
}

.promo-banner.small .promo-title {
  font-size: 16px;
}

.promo-desc {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 15px;
}

.promo-banner.small .promo-desc {
  font-size: 12px;
  margin-bottom: 10px;
}

.promo-price {
  display: flex;
  align-items: baseline;
  gap: 5px;
}

.promo-price-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
}

.promo-price-value {
  font-size: 24px;
  font-weight: 700;
}

.promo-price-small {
  display: flex;
  align-items: baseline;
  gap: 5px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
}

.price-highlight {
  font-size: 18px;
  font-weight: 700;
  color: white;
}

.promo-image {
  width: 200px;
  flex-shrink: 0;
}

.promo-image img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 10px;
}

.ranking-container {
  background: #f9fafc;
  border-radius: 12px;
  overflow: hidden;
}

.ranking-tabs {
  display: flex;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 5px;
  gap: 5px;
}

.ranking-tab {
  flex: 1;
  padding: 12px 0;
  text-align: center;
  font-size: 15px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.3s;
}

.ranking-tab:hover {
  color: white;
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
</style>

