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
          <span class="overview-icon">🔋</span>
          <span class="overview-title">账号概况</span>
        </div>
        <div class="overview-content">
          <div class="status-item">
            <span class="status-label">账号状态</span>
            <span class="status-value status-active">
              <span class="status-dot"></span>
              正常
            </span>
          </div>
          <div class="status-item">
            <span class="status-label">会员等级</span>
            <span class="status-value">
              <span class="vip-badge">黄金会员</span>
            </span>
          </div>
          <div class="status-item">
            <span class="status-label">会员有效期</span>
            <span class="status-value">{{ vipExpireDate }}</span>
          </div>
          <div class="status-item">
            <span class="status-label">积分余额</span>
            <span class="status-value highlight">{{ points }} 积分</span>
          </div>
        </div>
      </div>
      
      <div class="privileges-card">
        <div class="card-header">
          <span class="card-icon">⭐</span>
          <span class="card-title">会员特权</span>
        </div>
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
      
      <div class="activity-card">
        <div class="card-header">
          <span class="card-icon">📊</span>
          <span class="card-title">购车活动记录</span>
        </div>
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
      
      <div class="stats-card">
        <div class="card-header">
          <span class="card-icon">📈</span>
          <span class="card-title">购车统计</span>
        </div>
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-icon">👁️</div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.viewedCars }}</div>
              <div class="stat-label">浏览车型</div>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon">❤️</div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.favoriteCars }}</div>
              <div class="stat-label">收藏车型</div>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon">📞</div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.consultations }}</div>
              <div class="stat-label">咨询次数</div>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon">🎁</div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.coupons }}</div>
              <div class="stat-label">可用优惠券</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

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
  coupons: number;
}

export default Vue.extend({
  name: "AccountStatus",
  data() {
    return {
      vipExpireDate: "2025-06-15",
      points: 2580,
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
        coupons: 3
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
  border-radius: 12px;
  padding: 24px;
  color: white;
}

.overview-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.overview-icon {
  font-size: 24px;
}

.overview-title {
  font-size: 18px;
  font-weight: 600;
}

.overview-content {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.status-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.status-label {
  font-size: 13px;
  opacity: 0.8;
}

.status-value {
  font-size: 16px;
  font-weight: 600;
}

.status-value.status-active {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-dot {
  width: 8px;
  height: 8px;
  background: #4ade80;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.vip-badge {
  display: inline-block;
  padding: 4px 12px;
  background: rgba(255, 215, 0);
  color: #8b4513;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
}

.status-value.highlight {
  color: #ffd700;
}

.privileges-card,
.activity-card,
.stats-card {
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

.privileges-list {
  padding: 10px 0;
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

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 24px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: #f9fafc;
  border-radius: 10px;
  transition: all 0.3s;
}

.stat-item:hover {
  background: #f0f3ff;
  transform: translateY(-2px);
}

.stat-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.stat-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #333;
}

.stat-label {
  font-size: 13px;
  color: #999;
}
</style>
