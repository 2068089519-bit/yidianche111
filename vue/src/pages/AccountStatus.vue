<template>
  <div class="accountstatus">
    <div class="page-header">
      <button class="back-btn" @click="goHome">
        <span class="back-icon">←</span>
        <span>返回首页</span>
      </button>
      <h2 class="page-title">账号状态</h2>
    </div>
    
    <div class="status-section">
      <div class="status-overview">
        <div class="overview-card">
          <div class="overview-header">
            <div class="account-icon">
              <img :src="userInfo.avatar" alt="头像" class="account-avatar" />
              <div class="status-badge" :class="userInfo.accountStatus === '正常' ? 'active' : 'warning'">
                <span class="status-dot"></span>
                {{ userInfo.accountStatus }}
              </div>
            </div>
            <div class="account-info">
              <div class="account-name">{{ userInfo.username }}</div>
              <div class="member-level">
                <span class="vip-badge">{{ userInfo.memberLevel }}</span>
              </div>
            </div>
          </div>
          <div class="overview-stats">
            <div class="stat-item">
              <div class="stat-value">{{ userInfo.points }}</div>
              <div class="stat-label">积分余额</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ userInfo.coupons }}</div>
              <div class="stat-label">可用优惠券</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ userInfo.followedCars }}</div>
              <div class="stat-label">关注车型</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ userInfo.consultations }}</div>
              <div class="stat-label">咨询次数</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="info-card">
        <div class="card-header">
          <span class="card-icon">⭐</span>
          <span class="card-title">会员特权</span>
        </div>
        <div class="card-content">
          <div class="privileges-list">
            <div 
              v-for="(privilege, index) in privileges" 
              :key="index" 
              class="privilege-item"
            >
              <div class="privilege-icon">{{ privilege.icon }}</div>
              <div class="privilege-info">
                <div class="privilege-name">{{ privilege.name }}</div>
                <div class="privilege-desc">{{ privilege.description }}</div>
              </div>
              <div class="privilege-status">
                <span :class="['status-badge', privilege.isActive ? 'active' : 'inactive']">
                  {{ privilege.isActive ? '已开通' : '未开通' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="info-card">
        <div class="card-header">
          <span class="card-icon">📊</span>
          <span class="card-title">购车统计</span>
        </div>
        <div class="card-content">
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-card-icon">👁️</div>
              <div class="stat-card-info">
                <div class="stat-card-value">{{ stats.viewedCars }}</div>
                <div class="stat-card-label">浏览车型</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-card-icon">❤️</div>
              <div class="stat-card-info">
                <div class="stat-card-value">{{ stats.favoriteCars }}</div>
                <div class="stat-card-label">收藏车型</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-card-icon">📞</div>
              <div class="stat-card-info">
                <div class="stat-card-value">{{ stats.consultations }}</div>
                <div class="stat-card-label">咨询次数</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-card-icon">🎁</div>
              <div class="stat-card-info">
                <div class="stat-card-value">{{ stats.couponsUsed }}</div>
                <div class="stat-card-label">已用优惠券</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="info-card">
        <div class="card-header">
          <span class="card-icon">📋</span>
          <span class="card-title">购车活动记录</span>
        </div>
        <div class="card-content">
          <div class="activity-table">
            <table>
              <thead>
                <tr>
                  <th>活动名称</th>
                  <th>参与时间</th>
                  <th>状态</th>
                  <th>获得奖励</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(activity, index) in activities" :key="index">
                  <td>{{ activity.name }}</td>
                  <td>{{ activity.time }}</td>
                  <td>
                    <span :class="['activity-status', activity.status]">
                      {{ activity.statusText }}
                    </span>
                  </td>
                  <td>{{ activity.reward }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <div class="info-card">
        <div class="card-header">
          <span class="card-icon">🔧</span>
          <span class="card-title">账号安全</span>
        </div>
        <div class="card-content">
          <div class="security-list">
            <div class="security-item">
              <div class="security-info">
                <div class="security-name">登录密码</div>
                <div class="security-desc">用于账号登录验证</div>
              </div>
              <div class="security-action">
                <span class="security-status set">已设置</span>
                <button class="modify-btn">修改</button>
              </div>
            </div>
            <div class="security-item">
              <div class="security-info">
                <div class="security-name">绑定手机</div>
                <div class="security-desc">当前绑定：{{ userInfo.phone }}</div>
              </div>
              <div class="security-action">
                <span class="security-status set">已绑定</span>
                <button class="modify-btn">更换</button>
              </div>
            </div>
            <div class="security-item">
              <div class="security-info">
                <div class="security-name">绑定邮箱</div>
                <div class="security-desc">当前绑定：{{ userInfo.email }}</div>
              </div>
              <div class="security-action">
                <span class="security-status set">已绑定</span>
                <button class="modify-btn">更换</button>
              </div>
            </div>
            <div class="security-item">
              <div class="security-info">
                <div class="security-name">实名认证</div>
                <div class="security-desc">用于购车身份验证</div>
              </div>
              <div class="security-action">
                <span class="security-status unset">未认证</span>
                <button class="modify-btn primary">去认证</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

interface UserInfo {
  username: string;
  avatar: string;
  accountStatus: string;
  memberLevel: string;
  points: number;
  coupons: number;
  followedCars: number;
  consultations: number;
  phone: string;
  email: string;
}

interface Privilege {
  icon: string;
  name: string;
  description: string;
  isActive: boolean;
}

interface Activity {
  name: string;
  time: string;
  status: string;
  statusText: string;
  reward: string;
}

interface Stats {
  viewedCars: number;
  favoriteCars: number;
  consultations: number;
  couponsUsed: number;
}

export default Vue.extend({
  name: "AccountStatus",
  data() {
    return {
      userInfo: {
        username: "一点车用户",
        avatar: "../images/photo.png",
        accountStatus: "正常",
        memberLevel: "黄金会员",
        points: 2580,
        coupons: 3,
        followedCars: 12,
        consultations: 8,
        phone: "138****8888",
        email: "zhangsan@example.com"
      } as UserInfo,
      privileges: [
        {
          icon: "🎁",
          name: "购车优惠券",
          description: "会员专属购车优惠券，最高可减5000元",
          isActive: true
        },
        {
          icon: "🎯",
          name: "优先提车权",
          description: "热门车型优先提车，无需等待",
          isActive: true
        },
        {
          icon: "💎",
          name: "VIP专属服务",
          description: "一对一专属购车顾问服务",
          isActive: true
        },
        {
          icon: "🔧",
          name: "售后保养优惠",
          description: "售后保养享受8.5折优惠",
          isActive: false
        },
        {
          icon: "📞",
          name: "专属客服热线",
          description: "400专属客服热线，优先接听",
          isActive: true
        }
      ] as Privilege[],
      activities: [
        {
          name: "春季购车节",
          time: "2024-03-15",
          status: "completed",
          statusText: "已完成",
          reward: "200积分 + 500元优惠券"
        },
        {
          name: "新车试驾活动",
          time: "2024-02-20",
          status: "completed",
          statusText: "已完成",
          reward: "100积分"
        },
        {
          name: "会员日抽奖",
          time: "2024-01-10",
          status: "completed",
          statusText: "已完成",
          reward: "车载香水一份"
        }
      ] as Activity[],
      stats: {
        viewedCars: 156,
        favoriteCars: 12,
        consultations: 8,
        couponsUsed: 5
      } as Stats
    };
  },
  methods: {
    goHome() {
      this.$router.push("/admin/home");
    }
  }
});
</script>

<style scoped>
.accountstatus {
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

.status-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.overview-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 30px;
  color: white;
  box-shadow: 0 10px 40px rgba(102, 126, 234, 0.3);
}

.overview-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
  padding-bottom: 25px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.account-icon {
  position: relative;
}

.account-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 4px solid rgba(255, 255, 255, 0.3);
  object-fit: cover;
}

.status-badge {
  position: absolute;
  bottom: -5px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 20px;
  font-size: 12px;
}

.status-badge.active {
  background: rgba(74, 222, 128, 0.2);
}

.status-badge.warning {
  background: rgba(255, 165, 0, 0.2);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #bbb;
}

.status-badge.active .status-dot {
  background: #4ade80;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.account-info {
  flex: 1;
}

.account-name {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 10px;
}

.vip-badge {
  display: inline-block;
  padding: 6px 16px;
  background: linear-gradient(135deg, #ffd700 0%, #ffb700 100%);
  color: #8b4513;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
}

.overview-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.stat-item {
  text-align: center;
  padding: 15px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  backdrop-filter: blur(10px);
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 13px;
  opacity: 0.8;
}

.info-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 24px;
  background: #f8f9fa;
  border-bottom: 1px solid #eee;
}

.card-icon {
  font-size: 20px;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.card-content {
  padding: 10px 0;
}

.privileges-list {
  padding: 0;
}

.privilege-item {
  display: flex;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.3s;
}

.privilege-item:last-child {
  border-bottom: none;
}

.privilege-item:hover {
  background: #f9fafc;
}

.privilege-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #f0f3ff 0%, #e8ecff 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  margin-right: 16px;
}

.privilege-info {
  flex: 1;
}

.privilege-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.privilege-desc {
  font-size: 13px;
  color: #999;
}

.privilege-status {
  margin-left: 16px;
}

.status-badge {
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.active {
  background: #e8f5e9;
  color: #4caf50;
}

.status-badge.inactive {
  background: #f5f5f5;
  color: #999;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 20px 24px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: #f9fafc;
  border-radius: 12px;
  transition: all 0.3s;
}

.stat-card:hover {
  background: #f0f3ff;
  transform: translateY(-2px);
}

.stat-card-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.stat-card-value {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin-bottom: 4px;
}

.stat-card-label {
  font-size: 13px;
  color: #999;
}

.activity-table {
  padding: 20px 24px;
}

.activity-table table {
  width: 100%;
  border-collapse: collapse;
}

.activity-table th {
  text-align: left;
  padding: 12px 16px;
  background: #f8f9fa;
  font-size: 13px;
  font-weight: 600;
  color: #666;
  border-bottom: 2px solid #eee;
}

.activity-table td {
  padding: 14px 16px;
  font-size: 14px;
  color: #333;
  border-bottom: 1px solid #f0f0f0;
}

.activity-table tr:last-child td {
  border-bottom: none;
}

.activity-status {
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.activity-status.completed {
  background: #e8f5e9;
  color: #4caf50;
}

.activity-status.ongoing {
  background: #fff3e0;
  color: #ff9800;
}

.security-list {
  padding: 0;
}

.security-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.3s;
}

.security-item:last-child {
  border-bottom: none;
}

.security-item:hover {
  background: #f9fafc;
}

.security-info {
  flex: 1;
}

.security-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.security-desc {
  font-size: 13px;
  color: #999;
}

.security-action {
  display: flex;
  align-items: center;
  gap: 15px;
}

.security-status {
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.security-status.set {
  background: #e8f5e9;
  color: #4caf50;
}

.security-status.unset {
  background: #fff3e0;
  color: #ff9800;
}

.modify-btn {
  padding: 6px 16px;
  background: transparent;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.modify-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.modify-btn.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
}

.modify-btn.primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

@media (max-width: 1024px) {
  .overview-stats {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .overview-header {
    flex-direction: column;
    text-align: center;
  }
  
  .overview-stats {
    grid-template-columns: 1fr;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .security-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .security-action {
    width: 100%;
    justify-content: space-between;
  }
  
  .activity-table {
    overflow-x: auto;
  }
  
  .activity-table table {
    min-width: 500px;
  }
}
</style>
