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
      <div class="info-card">
        <div class="card-header">
          <h3>基本信息</h3>
        </div>
        <div class="card-content">
          <div class="info-row">
            <span class="info-label">用户名</span>
            <span class="info-value">{{ userInfo.username }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">会员等级</span>
            <span class="info-value highlight">
              <span class="vip-badge">VIP会员</span>
              <span class="vip-level">黄金会员</span>
            </span>
          </div>
          <div class="info-row">
            <span class="info-label">注册时间</span>
            <span class="info-value">{{ userInfo.registerDate }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">账号状态</span>
            <span class="info-value status-normal">正常</span>
          </div>
        </div>
      </div>
      
      <div class="info-card">
        <div class="card-header">
          <h3>个人资料</h3>
        </div>
        <div class="card-content">
          <div class="info-row">
            <span class="info-label">头像</span>
            <div class="info-value avatar-section">
              <img :src="userInfo.avatar" class="user-avatar" alt="头像" />
              <button class="change-avatar-btn">更换头像</button>
            </div>
          </div>
          <div class="info-row">
            <span class="info-label">真实姓名</span>
            <span class="info-value">{{ userInfo.realName }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">性别</span>
            <span class="info-value">{{ userInfo.gender }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">手机号码</span>
            <span class="info-value">{{ userInfo.phone }} <span class="verified-tag">已验证</span></span>
          </div>
          <div class="info-row">
            <span class="info-label">电子邮箱</span>
            <span class="info-value">{{ userInfo.email }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">所在城市</span>
            <span class="info-value">{{ userInfo.city }}</span>
          </div>
        </div>
      </div>
      
      <div class="info-card">
        <div class="card-header">
          <h3>购车偏好</h3>
        </div>
        <div class="card-content">
          <div class="info-row">
            <span class="info-label">心仪品牌</span>
            <div class="info-value brands-list">
              <span v-for="brand in userInfo.favoriteBrands" :key="brand" class="brand-tag">{{ brand }}</span>
            </div>
          </div>
          <div class="info-row">
            <span class="info-label">预算范围</span>
            <span class="info-value">{{ userInfo.budgetRange }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">购车用途</span>
            <span class="info-value">{{ userInfo.purpose }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">关注车型数</span>
            <span class="info-value">{{ userInfo.followedCars }} 款</span>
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
  registerDate: string;
  avatar: string;
  realName: string;
  gender: string;
  phone: string;
  email: string;
  city: string;
  favoriteBrands: string[];
  budgetRange: string;
  purpose: string;
  followedCars: number;
}

export default Vue.extend({
  name: "AccountInfo",
  data() {
    return {
      userInfo: {
        username: "张三",
        registerDate: "2023-06-15",
        avatar: "../images/photo.png",
        realName: "张三",
        gender: "男",
        phone: "138****8888",
        email: "zhangsan@example.com",
        city: "北京市",
        favoriteBrands: ["奔驰", "宝马", "奥迪"],
        budgetRange: "30-50万",
        purpose: "家用 + 商务",
        followedCars: 12
      } as UserInfo
    };
  },
  methods: {
    goHome() {
      this.$router.push("/admin/home");
    },
    editInfo() {
      this.$router.push("/admin/accoutinfoedit");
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
  padding: 20px 24px;
}

.info-row {
  display: flex;
  align-items: flex-start;
  padding: 14px 0;
  border-bottom: 1px solid #f0f0f0;
}

.info-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.info-label {
  width: 120px;
  font-size: 14px;
  color: #999;
  flex-shrink: 0;
  padding-top: 2px;
}

.info-value {
  flex: 1;
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.info-value.highlight {
  display: flex;
  align-items: center;
  gap: 10px;
}

.vip-badge {
  padding: 4px 10px;
  background: linear-gradient(135deg, #ffd700 0%, #ffb700 100%);
  color: #8b4513;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

.vip-level {
  font-size: 14px;
  color: #ff6b6b;
  font-weight: 600;
}

.status-normal {
  padding: 4px 12px;
  background: #e8f5e9;
  color: #4caf50;
  border-radius: 4px;
  font-size: 13px;
}

.avatar-section {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #f0f0f0;
}

.change-avatar-btn {
  padding: 8px 16px;
  background: #f5f7fa;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.change-avatar-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.verified-tag {
  margin-left: 8px;
  padding: 2px 8px;
  background: #e8f4fd;
  color: #4a90e2;
  border-radius: 4px;
  font-size: 12px;
}

.brands-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.brand-tag {
  padding: 4px 12px;
  background: linear-gradient(135deg, #f0f3ff 0%, #e8ecff 100%);
  color: #667eea;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 500;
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
</style>