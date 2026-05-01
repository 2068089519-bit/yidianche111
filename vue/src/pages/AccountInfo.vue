<template>
  <div class="accountinfo">
    <div class="page-header">
      <button class="back-btn" @click="goHome">
        <span class="back-icon">←</span>
        <span>返回首页</span>
      </button>
      <h2 class="page-title">账号信息</h2>
    </div>
    
    <div class="info-section">
      <div class="info-card profile-card">
        <div class="card-header">
          <h3>个人信息</h3>
        </div>
        <div class="card-content">
          <div class="profile-header">
            <div class="avatar-section">
              <img :src="userInfo.avatar" class="user-avatar" alt="头像" />
              <button class="change-avatar-btn" @click="changeAvatar">更换头像</button>
            </div>
            <div class="profile-info">
              <div class="username">{{ userInfo.username }}</div>
              <div class="vip-info">
                <span class="vip-badge">{{ userInfo.memberLevel }}</span>
                <span class="expire-date">有效期至 {{ userInfo.memberExpireDate }}</span>
              </div>
              <div class="account-status">
                <span class="status-dot active"></span>
                <span>账号状态：{{ userInfo.accountStatus }}</span>
              </div>
            </div>
          </div>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">真实姓名</span>
              <span class="info-value">{{ userInfo.realName }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">性别</span>
              <span class="info-value">{{ userInfo.gender }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">手机号码</span>
              <span class="info-value">{{ userInfo.phone }} <span class="verified-tag">已验证</span></span>
            </div>
            <div class="info-item">
              <span class="info-label">电子邮箱</span>
              <span class="info-value">{{ userInfo.email }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">所在城市</span>
              <span class="info-value">{{ userInfo.city }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">注册时间</span>
              <span class="info-value">{{ userInfo.registerDate }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="info-card">
        <div class="card-header">
          <h3>购车偏好</h3>
        </div>
        <div class="card-content">
          <div class="preference-list">
            <div class="preference-item">
              <span class="pref-label">心仪品牌</span>
              <div class="pref-value brands-list">
                <span v-for="brand in userInfo.favoriteBrands" :key="brand" class="brand-tag">{{ brand }}</span>
              </div>
            </div>
            <div class="preference-item">
              <span class="pref-label">预算范围</span>
              <span class="pref-value budget">{{ userInfo.budgetRange }}</span>
            </div>
            <div class="preference-item">
              <span class="pref-label">购车用途</span>
              <span class="pref-value">{{ userInfo.purpose }}</span>
            </div>
            <div class="preference-item">
              <span class="pref-label">关注车型</span>
              <span class="pref-value highlight">{{ userInfo.followedCars }} 款</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="info-card">
        <div class="card-header">
          <h3>账户资产</h3>
        </div>
        <div class="card-content">
          <div class="assets-grid">
            <div class="asset-item">
              <div class="asset-icon points">💰</div>
              <div class="asset-info">
                <div class="asset-value">{{ userInfo.points }}</div>
                <div class="asset-label">积分余额</div>
              </div>
            </div>
            <div class="asset-item">
              <div class="asset-icon coupon">🎫</div>
              <div class="asset-info">
                <div class="asset-value">{{ userInfo.coupons }}</div>
                <div class="asset-label">可用优惠券</div>
              </div>
            </div>
            <div class="asset-item">
              <div class="asset-icon balance">💳</div>
              <div class="asset-info">
                <div class="asset-value">¥{{ userInfo.balance }}</div>
                <div class="asset-label">账户余额</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="info-card">
        <div class="card-header">
          <h3>最近活动</h3>
        </div>
        <div class="card-content">
          <div class="activity-list">
            <div 
              v-for="(activity, index) in recentActivities" 
              :key="index" 
              class="activity-item"
            >
              <div class="activity-icon">{{ activity.icon }}</div>
              <div class="activity-content">
                <div class="activity-title">{{ activity.title }}</div>
                <div class="activity-desc">{{ activity.description }}</div>
              </div>
              <div class="activity-time">{{ activity.time }}</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="action-buttons">
        <button class="edit-btn" @click="editInfo">编辑资料</button>
        <button class="security-btn">账号安全</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

interface UserInfo {
  username: string;
  realName: string;
  avatar: string;
  gender: string;
  phone: string;
  email: string;
  city: string;
  registerDate: string;
  memberLevel: string;
  memberExpireDate: string;
  accountStatus: string;
  favoriteBrands: string[];
  budgetRange: string;
  purpose: string;
  followedCars: number;
  points: number;
  coupons: number;
  balance: number;
}

interface Activity {
  icon: string;
  title: string;
  description: string;
  time: string;
}

export default Vue.extend({
  name: "AccountInfo",
  data() {
    return {
      userInfo: {
        username: "一点车用户",
        realName: "张三",
        avatar: "../images/photo.png",
        gender: "男",
        phone: "138****8888",
        email: "zhangsan@example.com",
        city: "北京市",
        registerDate: "2023-06-15",
        memberLevel: "黄金会员",
        memberExpireDate: "2025-06-15",
        accountStatus: "正常",
        favoriteBrands: ["奔驰", "宝马", "奥迪"],
        budgetRange: "30-50万",
        purpose: "家用 + 商务",
        followedCars: 12,
        points: 2580,
        coupons: 3,
        balance: 0
      } as UserInfo,
      recentActivities: [
        {
          icon: "🚗",
          title: "浏览奔驰 E级",
          description: "查看了车型详情",
          time: "2小时前"
        },
        {
          icon: "❤️",
          title: "收藏宝马 3系",
          description: "添加到收藏列表",
          time: "1天前"
        },
        {
          icon: "💬",
          title: "咨询奥迪 A6L",
          description: "联系了在线客服",
          time: "2天前"
        },
        {
          icon: "🎁",
          title: "获得购车优惠券",
          description: "注册成功奖励",
          time: "10天前"
        }
      ] as Activity[]
    };
  },
  methods: {
    goHome() {
      this.$router.push("/admin/home");
    },
    editInfo() {
      this.$router.push("/admin/accoutinfoedit");
    },
    changeAvatar() {
      alert("更换头像功能开发中...");
    }
  }
});
</script>

<style scoped>
.accountinfo {
  width: 100%;
  min-height: 100%;
  background: #f5f7fa;
  padding: 20px;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 25px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.back-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.back-icon {
  font-size: 16px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.info-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.card-header {
  padding: 16px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.card-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: white;
}

.card-content {
  padding: 24px;
}

.profile-card .card-content {
  padding: 0;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 30px;
  padding: 24px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e8ecf3 100%);
  border-bottom: 1px solid #eee;
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid white;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.change-avatar-btn {
  padding: 8px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 20px;
  font-size: 13px;
  color: white;
  cursor: pointer;
  transition: all 0.3s;
}

.change-avatar-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.profile-info {
  flex: 1;
}

.username {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin-bottom: 10px;
}

.vip-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.vip-badge {
  padding: 6px 16px;
  background: linear-gradient(135deg, #ffd700 0%, #ffb700 100%);
  color: #8b4513;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
}

.expire-date {
  font-size: 13px;
  color: #999;
}

.account-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #666;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #999;
}

.status-dot.active {
  background: #4ade80;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  padding: 24px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.info-label {
  font-size: 13px;
  color: #999;
}

.info-value {
  font-size: 15px;
  color: #333;
  font-weight: 500;
}

.verified-tag {
  margin-left: 8px;
  padding: 2px 8px;
  background: #e8f4fd;
  color: #4a90e2;
  border-radius: 4px;
  font-size: 12px;
}

.preference-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.preference-item {
  display: flex;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.preference-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.pref-label {
  width: 100px;
  font-size: 14px;
  color: #999;
  flex-shrink: 0;
}

.pref-value {
  font-size: 15px;
  color: #333;
  font-weight: 500;
}

.pref-value.budget {
  color: #ff6565;
  font-size: 18px;
}

.pref-value.highlight {
  color: #667eea;
  font-size: 18px;
}

.brands-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.brand-tag {
  padding: 6px 16px;
  background: linear-gradient(135deg, #f0f3ff 0%, #e8ecff 100%);
  color: #667eea;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
}

.assets-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.asset-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: #f9fafc;
  border-radius: 10px;
  transition: all 0.3s;
}

.asset-item:hover {
  background: #f0f3ff;
  transform: translateY(-2px);
}

.asset-icon {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.asset-icon.points {
  background: linear-gradient(135deg, #ffd700 0%, #ffb700 100%);
}

.asset-icon.coupon {
  background: linear-gradient(135deg, #ff6b6b 0%, #ffa500 100%);
}

.asset-icon.balance {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.asset-info {
  flex: 1;
}

.asset-value {
  font-size: 22px;
  font-weight: 700;
  color: #333;
  margin-bottom: 4px;
}

.asset-label {
  font-size: 13px;
  color: #999;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: #f9fafc;
  border-radius: 10px;
  transition: all 0.3s;
}

.activity-item:hover {
  background: #f0f3ff;
}

.activity-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.activity-content {
  flex: 1;
}

.activity-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.activity-desc {
  font-size: 13px;
  color: #999;
}

.activity-time {
  font-size: 12px;
  color: #bbb;
  flex-shrink: 0;
}

.action-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
  padding-top: 10px;
}

.edit-btn,
.security-btn {
  padding: 12px 40px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
}

.edit-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.edit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
}

.security-btn {
  background: white;
  color: #667eea;
  border: 1px solid #667eea;
}

.security-btn:hover {
  background: #f5f7fa;
}

@media (max-width: 768px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
  
  .assets-grid {
    grid-template-columns: 1fr;
  }
  
  .profile-header {
    flex-direction: column;
    text-align: center;
  }
  
  .vip-info {
    justify-content: center;
  }
  
  .action-buttons {
    flex-direction: column;
  }
}
</style>
