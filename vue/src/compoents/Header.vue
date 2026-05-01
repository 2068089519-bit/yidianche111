<template>
  <div class="header">
    <div class="my_center">
      <div class="logo" @click="goHome">
        <img src="../images/ydc-logo.png" alt />
      </div>
      <div class="header-center">
        <div class="search-btn" @click="showSearchModal = true">
          <i class="ydc-icon ydc-icon-find"></i>
          <span>搜索车型</span>
        </div>
      </div>
      <div class="user_info">
        <div class="user_dropdown" :class="{ 'is-active': showUserMenu }">
          <div class="user_trigger" @click="toggleUserMenu">
            <div class="user_avatar">
              <img :src="userInfo.avatar" alt="头像" />
              <div class="status_dot" :class="userInfo.status === 'online' ? 'online' : 'offline'"></div>
            </div>
            <div class="user_info_text">
              <div class="user_name">{{ userInfo.username }}</div>
              <div class="user_level">
                <span class="level_badge">{{ userInfo.memberLevel }}</span>
              </div>
            </div>
            <div class="dropdown_arrow" :class="{ 'rotated': showUserMenu }">▼</div>
          </div>
          <div class="user_menu" v-show="showUserMenu">
            <div class="menu_header">
              <div class="menu_avatar">
                <img :src="userInfo.avatar" alt="头像" />
              </div>
              <div class="menu_info">
                <div class="menu_name">{{ userInfo.username }}</div>
                <div class="menu_level">{{ userInfo.memberLevel }}</div>
              </div>
            </div>
            <div class="menu_items">
              <div class="menu_item" @click="goToAccountInfo">
                <span class="menu_icon">👤</span>
                <span class="menu_text">账号信息</span>
              </div>
              <div class="menu_item" @click="goToAccountStatus">
                <span class="menu_icon">📊</span>
                <span class="menu_text">账号状态</span>
              </div>
              <div class="menu_item" @click="goToFavorites">
                <span class="menu_icon">❤️</span>
                <span class="menu_text">我的收藏</span>
              </div>
              <div class="menu_item" @click="goToOrders">
                <span class="menu_icon">📋</span>
                <span class="menu_text">我的订单</span>
              </div>
              <div class="menu_item" @click="openSettings">
                <span class="menu_icon">⚙️</span>
                <span class="menu_text">设置</span>
              </div>
            </div>
            <div class="menu_footer">
              <div class="menu_item logout" @click="handleLogout">
                <span class="menu_icon">🚪</span>
                <span class="menu_text">退出登录</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="search-modal" v-if="showSearchModal" @click.self="closeSearch">
      <div class="search-content">
        <div class="search-header">
          <div class="search-input-wrapper">
            <i class="ydc-icon ydc-icon-search search-icon"></i>
            <input 
              type="text" 
              class="search-input" 
              placeholder="搜索车型、品牌、价格..."
              v-model="searchKeyword"
              @input="handleSearch"
              ref="searchInput"
              @keyup.enter="handleEnter"
            />
            <span class="search-clear" v-if="searchKeyword" @click.stop="clearSearch">✕</span>
          </div>
          <button class="search-close" @click="closeSearch">取消</button>
        </div>
        
        <div class="search-results" v-if="searchKeyword">
          <div v-if="searchResults.length > 0" class="results-list">
            <div class="results-header">
              <span>找到 {{ searchResults.length }} 款车型</span>
            </div>
            <div 
              v-for="car in searchResults" 
              :key="car.id" 
              class="result-item"
              @click="goToDetail(car.id)"
            >
              <div class="result-image">
                <img :src="car.image" :alt="car.name" />
              </div>
              <div class="result-info">
                <div class="result-name">{{ car.name }}</div>
                <div class="result-price">¥{{ car.price }}万</div>
                <div class="result-tags">
                  <span v-for="tag in car.tags" :key="tag" class="result-tag">{{ tag }}</span>
                </div>
              </div>
              <div class="result-arrow">→</div>
            </div>
          </div>
          <div v-else class="no-results">
            <div class="no-results-icon">🔍</div>
            <div class="no-results-text">未找到相关车型</div>
            <div class="no-results-hint">试试其他关键词，如"奔驰"、"SUV"、"20万"</div>
          </div>
        </div>
        
        <div class="search-hot" v-else>
          <div class="hot-title">🔥 热门搜索</div>
          <div class="hot-tags">
            <span 
              v-for="tag in hotTags" 
              :key="tag" 
              class="hot-tag"
              @click="selectHotTag(tag)"
            >{{ tag }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.header {
  width: 100%;
  height: 70px;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1000;
}
.my_center {
  width: 1180px;
  height: 70px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo {
  width: 130px;
  cursor: pointer;
  transition: transform 0.3s;
}
.logo:hover {
  transform: scale(1.02);
}
.logo img {
  width: 100%;
}

.header-center {
  display: flex;
  align-items: center;
}

.search-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 24px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 25px;
  color: rgba(255, 255, 255, 0.8);
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.search-btn:hover {
  background: rgba(255, 255, 255, 0.15);
  color: white;
  border-color: rgba(255, 255, 255, 0.3);
}

.search-btn i {
  font-size: 16px;
}

.search-btn span {
  font-size: 14px;
}

.user_info {
  position: relative;
}

.user_dropdown {
  position: relative;
}

.user_trigger {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.user_trigger:hover {
  background: rgba(255, 255, 255, 0.1);
}

.user_dropdown.is-active .user_trigger {
  background: rgba(255, 255, 255, 0.15);
}

.user_avatar {
  position: relative;
  width: 42px;
  height: 42px;
  flex-shrink: 0;
}

.user_avatar img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.status_dot {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid #1a1a2e;
  background: #999;
}

.status_dot.online {
  background: #4ade80;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.user_info_text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user_name {
  font-size: 14px;
  font-weight: 600;
  color: white;
}

.user_level {
  display: flex;
  align-items: center;
}

.level_badge {
  padding: 2px 8px;
  background: linear-gradient(135deg, #ffd700 0%, #ffb700 100%);
  color: #8b4513;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
}

.dropdown_arrow {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.6);
  transition: transform 0.3s;
}

.dropdown_arrow.rotated {
  transform: rotate(180deg);
}

.user_menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  width: 240px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  animation: slideDown 0.2s ease;
  z-index: 1001;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.menu_header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.menu_avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.menu_avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.menu_info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.menu_name {
  font-size: 16px;
  font-weight: 600;
  color: white;
}

.menu_level {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
}

.menu_items {
  padding: 8px 0;
}

.menu_item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.menu_item:hover {
  background: #f8f9fa;
}

.menu_icon {
  width: 24px;
  text-align: center;
  font-size: 16px;
}

.menu_text {
  font-size: 14px;
  color: #333;
}

.menu_footer {
  border-top: 1px solid #f0f0f0;
  padding: 8px 0;
}

.menu_item.logout {
  color: #ff6565;
}

.menu_item.logout:hover {
  background: #fff5f5;
}

.menu_item.logout .menu_text {
  color: #ff6565;
}

.search-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 9999;
  display: flex;
  justify-content: center;
  padding-top: 100px;
  backdrop-filter: blur(5px);
}

.search-content {
  width: 100%;
  max-width: 700px;
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  max-height: 80vh;
  display: flex;
  flex-direction: column;
}

.search-header {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  border-bottom: 1px solid #f0f0f0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.search-input-wrapper {
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  background: white;
  border-radius: 25px;
  padding: 0 15px;
}

.search-icon {
  font-size: 18px;
  color: #999;
  margin-right: 10px;
}

.search-input {
  flex: 1;
  height: 44px;
  border: none;
  outline: none;
  font-size: 16px;
  color: #333;
  background: transparent;
}

.search-input::placeholder {
  color: #bbb;
}

.search-clear {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #e8ecf3;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 12px;
  color: #999;
  transition: all 0.3s;
}

.search-clear:hover {
  background: #ddd;
  color: #666;
}

.search-close {
  padding: 12px 20px;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 8px;
  color: white;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.search-close:hover {
  background: rgba(255, 255, 255, 0.3);
}

.search-results {
  flex: 1;
  overflow-y: auto;
  min-height: 200px;
}

.results-list {
  padding: 15px;
}

.results-header {
  font-size: 14px;
  color: #999;
  margin-bottom: 15px;
  padding-left: 5px;
}

.result-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: #f9fafc;
  border-radius: 12px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: all 0.3s;
}

.result-item:hover {
  background: #eef2f8;
  transform: translateX(5px);
}

.result-image {
  width: 120px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
}

.result-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.result-info {
  flex: 1;
}

.result-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
}

.result-price {
  font-size: 18px;
  font-weight: 700;
  color: #ff6565;
  margin-bottom: 8px;
}

.result-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.result-tag {
  padding: 3px 10px;
  background: white;
  border-radius: 4px;
  font-size: 12px;
  color: #667eea;
}

.result-arrow {
  font-size: 20px;
  color: #bbb;
  transition: transform 0.3s;
}

.result-item:hover .result-arrow {
  transform: translateX(5px);
  color: #667eea;
}

.no-results {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
}

.no-results-icon {
  font-size: 60px;
  margin-bottom: 20px;
  opacity: 0.5;
}

.no-results-text {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
}

.no-results-hint {
  font-size: 14px;
  color: #999;
}

.search-hot {
  padding: 25px;
}

.hot-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 15px;
}

.hot-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hot-tag {
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.hot-tag:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

@media (max-width: 1200px) {
  .my_center {
    width: 100%;
    padding: 0 20px;
  }
}

@media (max-width: 768px) {
  .header-center {
    display: none;
  }
  
  .user_name,
  .user_level,
  .dropdown_arrow {
    display: none;
  }
}
</style>

<script lang="ts">
import Vue from "vue";

interface SearchCar {
  id: number;
  name: string;
  price: string;
  image: string;
  tags: string[];
  brand: string;
}

interface UserInfo {
  username: string;
  avatar: string;
  memberLevel: string;
  status: string;
}

export default Vue.extend({
  name: "Header",
  data() {
    return {
      showSearchModal: false,
      showUserMenu: false,
      searchKeyword: "",
      searchResults: [] as SearchCar[],
      hotTags: ["奔驰", "宝马", "奥迪", "SUV", "20万", "30万", "商务", "家用"],
      allCars: [] as SearchCar[],
      userInfo: {
        username: "一点车用户",
        avatar: "../images/photo.png",
        memberLevel: "黄金会员",
        status: "online"
      } as UserInfo
    };
  },
  created() {
    this.initCarData();
    this.addDocumentClickListener();
  },
  beforeDestroy() {
    this.removeDocumentClickListener();
  },
  methods: {
    initCarData() {
      this.allCars = [
        {
          id: 1,
          name: "奔驰 E级",
          price: "43.68-55.60",
          image: "https://picsum.photos/seed/car1/400/300",
          tags: ["中大型车", "豪华", "舒适", "商务"],
          brand: "奔驰"
        },
        {
          id: 2,
          name: "宝马 3系",
          price: "29.99-39.99",
          image: "https://picsum.photos/seed/car2/400/300",
          tags: ["中型车", "运动", "操控", "驾驶乐趣"],
          brand: "宝马"
        },
        {
          id: 3,
          name: "奥迪 A6L",
          price: "42.79-65.68",
          image: "https://picsum.photos/seed/car3/400/300",
          tags: ["中大型车", "商务", "科技", "豪华"],
          brand: "奥迪"
        },
        {
          id: 4,
          name: "丰田 凯美瑞",
          price: "17.98-26.98",
          image: "https://picsum.photos/seed/car4/400/300",
          tags: ["中型车", "家用", "可靠", "省油"],
          brand: "丰田"
        },
        {
          id: 5,
          name: "奔驰 C级",
          price: "32.52-37.73",
          image: "https://picsum.photos/seed/car5/400/300",
          tags: ["中型车", "豪华", "运动", "时尚"],
          brand: "奔驰"
        },
        {
          id: 6,
          name: "奔驰 GLC",
          price: "42.78-53.13",
          image: "https://picsum.photos/seed/car6/400/300",
          tags: ["中型SUV", "豪华", "越野", "家用"],
          brand: "奔驰"
        },
        {
          id: 7,
          name: "宝马 5系",
          price: "43.65-56.25",
          image: "https://picsum.photos/seed/car7/400/300",
          tags: ["中大型车", "豪华", "商务", "运动"],
          brand: "宝马"
        },
        {
          id: 8,
          name: "宝马 X5",
          price: "61.50-80.49",
          image: "https://picsum.photos/seed/car8/400/300",
          tags: ["中大型SUV", "豪华", "运动", "越野"],
          brand: "宝马"
        },
        {
          id: 9,
          name: "奥迪 A4L",
          price: "30.68-39.68",
          image: "https://picsum.photos/seed/car9/400/300",
          tags: ["中型车", "豪华", "运动", "时尚"],
          brand: "奥迪"
        },
        {
          id: 10,
          name: "奥迪 Q5L",
          price: "39.75-48.88",
          image: "https://picsum.photos/seed/car10/400/300",
          tags: ["中型SUV", "豪华", "家用", "越野"],
          brand: "奥迪"
        },
        {
          id: 11,
          name: "丰田 汉兰达",
          price: "26.88-34.88",
          image: "https://picsum.photos/seed/car11/400/300",
          tags: ["中型SUV", "家用", "7座", "可靠"],
          brand: "丰田"
        },
        {
          id: 12,
          name: "丰田 RAV4",
          price: "17.68-26.38",
          image: "https://picsum.photos/seed/car12/400/300",
          tags: ["紧凑型SUV", "家用", "越野", "省油"],
          brand: "丰田"
        }
      ];
    },
    addDocumentClickListener() {
      document.addEventListener("click", this.handleDocumentClick);
    },
    removeDocumentClickListener() {
      document.removeEventListener("click", this.handleDocumentClick);
    },
    handleDocumentClick(event: MouseEvent) {
      const target = event.target as HTMLElement;
      if (!target.closest(".user_dropdown")) {
        this.showUserMenu = false;
      }
    },
    toggleUserMenu() {
      this.showUserMenu = !this.showUserMenu;
    },
    handleSearch() {
      const keyword = this.searchKeyword.trim().toLowerCase();
      if (!keyword) {
        this.searchResults = [];
        return;
      }
      
      this.searchResults = this.allCars.filter(car => {
        const nameMatch = car.name.toLowerCase().includes(keyword);
        const brandMatch = car.brand.toLowerCase().includes(keyword);
        const tagMatch = car.tags.some(tag => tag.toLowerCase().includes(keyword));
        
        if (keyword.includes("20万")) {
          const price = parseFloat(car.price.split("-")[0]);
          return price >= 15 && price <= 25;
        }
        if (keyword.includes("30万")) {
          const price = parseFloat(car.price.split("-")[0]);
          return price >= 25 && price <= 35;
        }
        if (keyword.includes("suv")) {
          return car.tags.some(tag => tag.toLowerCase().includes("suv"));
        }
        
        return nameMatch || brandMatch || tagMatch;
      });
    },
    handleEnter() {
      if (this.searchResults.length > 0) {
        this.goToDetail(this.searchResults[0].id);
      }
    },
    clearSearch() {
      this.searchKeyword = "";
      this.searchResults = [];
      this.focusSearchInput();
    },
    selectHotTag(tag: string) {
      this.searchKeyword = tag;
      this.handleSearch();
      this.focusSearchInput();
    },
    closeSearch() {
      this.showSearchModal = false;
      this.searchKeyword = "";
      this.searchResults = [];
    },
    focusSearchInput() {
      this.$nextTick(() => {
        const input = this.$refs.searchInput as HTMLInputElement;
        if (input) {
          input.focus();
        }
      });
    },
    goHome() {
      this.$router.push("/admin/home");
    },
    goToDetail(carId: number) {
      this.closeSearch();
      this.$router.push(`/admin/carDetail/${carId}`);
    },
    goToAccountInfo() {
      this.showUserMenu = false;
      this.$router.push("/admin/accountinfo");
    },
    goToAccountStatus() {
      this.showUserMenu = false;
      this.$router.push("/admin/accountstatus");
    },
    goToFavorites() {
      this.showUserMenu = false;
      alert("我的收藏功能开发中...");
    },
    goToOrders() {
      this.showUserMenu = false;
      alert("我的订单功能开发中...");
    },
    openSettings() {
      this.showUserMenu = false;
      alert("设置功能开发中...");
    },
    handleLogout() {
      this.showUserMenu = false;
      if (confirm("确定要退出登录吗？")) {
        this.$root_router.push("/login");
      }
    }
  },
  watch: {
    showSearchModal(val: boolean) {
      if (val) {
        this.$nextTick(() => {
          this.focusSearchInput();
        });
      }
    }
  }
});
</script>
