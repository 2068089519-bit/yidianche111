<template>
  <div class="helperhotquestion">
    <div class="page-header">
      <h2 class="page-title">在线客服</h2>
      <p class="page-subtitle">有任何问题，我们随时为您服务</p>
    </div>
    
    <div class="customer-service-section">
      <div class="service-cards">
        <div class="service-card primary" @click="openChat">
          <div class="card-icon">💬</div>
          <div class="card-content">
            <div class="card-title">在线智能客服</div>
            <div class="card-desc">7x24小时在线，随时解答您的购车疑问</div>
          </div>
          <div class="card-action">
            <button class="chat-btn">开始对话</button>
          </div>
        </div>
        
        <div class="service-card">
          <div class="card-icon">📞</div>
          <div class="card-content">
            <div class="card-title">客服热线</div>
            <div class="card-desc">工作时间：周一至周日 9:00-18:00</div>
          </div>
          <div class="card-action">
            <div class="phone-number">400-888-8888</div>
          </div>
        </div>
        
        <div class="service-card">
          <div class="card-icon">📧</div>
          <div class="card-content">
            <div class="card-title">邮件咨询</div>
            <div class="card-desc">24小时内回复您的邮件咨询</div>
          </div>
          <div class="card-action">
            <div class="email-address">service@yidianche.com</div>
          </div>
        </div>
      </div>
      
      <div class="faq-section">
        <div class="faq-header">
          <h3 class="faq-title">常见问题</h3>
          <span class="faq-more">查看全部</span>
        </div>
        <div class="faq-list">
          <div class="faq-item" @click="toggleFaq(0)" :class="{ 'expanded': expandedFaq === 0 }">
            <div class="faq-question">
              <span class="faq-q">Q:</span>
              <span>如何查看车型详细信息？</span>
              <span class="faq-arrow">{{ expandedFaq === 0 ? '−' : '+' }}</span>
            </div>
            <div class="faq-answer" v-show="expandedFaq === 0">
              <span class="faq-a">A:</span>
              <span>您可以在首页点击"选车中心"或"热门在售车型"查看所有车型，点击任意车型卡片即可查看详细信息，包括价格、配置、图片等。</span>
            </div>
          </div>
          
          <div class="faq-item" @click="toggleFaq(1)" :class="{ 'expanded': expandedFaq === 1 }">
            <div class="faq-question">
              <span class="faq-q">Q:</span>
              <span>如何预约试驾？</span>
              <span class="faq-arrow">{{ expandedFaq === 1 ? '−' : '+' }}</span>
            </div>
            <div class="faq-answer" v-show="expandedFaq === 1">
              <span class="faq-a">A:</span>
              <span>您可以拨打客服热线400-888-8888预约试驾，或在车型详情页点击"预约试驾"按钮，填写您的联系方式，我们会有专人与您联系安排试驾时间。</span>
            </div>
          </div>
          
          <div class="faq-item" @click="toggleFaq(2)" :class="{ 'expanded': expandedFaq === 2 }">
            <div class="faq-question">
              <span class="faq-q">Q:</span>
              <span>如何联系当地经销商？</span>
              <span class="faq-arrow">{{ expandedFaq === 2 ? '−' : '+' }}</span>
            </div>
            <div class="faq-answer" v-show="expandedFaq === 2">
              <span class="faq-a">A:</span>
              <span>在车型详情页，您可以查看该品牌的授权经销商信息，包括地址、联系电话、营业时间等。您也可以拨打客服热线获取最新的经销商信息。</span>
            </div>
          </div>
          
          <div class="faq-item" @click="toggleFaq(3)" :class="{ 'expanded': expandedFaq === 3 }">
            <div class="faq-question">
              <span class="faq-q">Q:</span>
              <span>二手车如何评估价格？</span>
              <span class="faq-arrow">{{ expandedFaq === 3 ? '−' : '+' }}</span>
            </div>
            <div class="faq-answer" v-show="expandedFaq === 3">
              <span class="faq-a">A:</span>
              <span>二手车价格根据车况、年份、里程等因素综合评估。您可以在"二手车"页面使用估价工具，或联系在线客服获取专业评估建议。</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <CustomerService :visible.sync="showChat" />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import CustomerService from "../compoents/CustomerService.vue";

export default Vue.extend({
  name: "HelperHotQuestion",
  components: {
    CustomerService
  },
  data() {
    return {
      showChat: false,
      expandedFaq: null as number | null
    };
  },
  methods: {
    openChat() {
      this.showChat = true;
    },
    toggleFaq(index: number) {
      if (this.expandedFaq === index) {
        this.expandedFaq = null;
      } else {
        this.expandedFaq = index;
      }
    }
  }
});
</script>

<style scoped>
.helperhotquestion {
  width: 100%;
  min-height: 100%;
  background: linear-gradient(180deg, #f5f7fa 0%, #e8ecf3 100%);
  padding: 30px;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
}

.page-title {
  font-size: 32px;
  font-weight: 700;
  color: #333;
  margin: 0 0 10px 0;
}

.page-subtitle {
  font-size: 16px;
  color: #666;
  margin: 0;
}

.customer-service-section {
  max-width: 900px;
  margin: 0 auto;
}

.service-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.service-card {
  background: white;
  border-radius: 16px;
  padding: 30px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
  cursor: pointer;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(102, 126, 234, 0.15);
}

.service-card.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.service-card.primary .card-title,
.service-card.primary .card-desc {
  color: white;
}

.card-icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.card-content {
  margin-bottom: 20px;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.card-desc {
  font-size: 14px;
  color: #999;
  line-height: 1.5;
}

.card-action {
  padding-top: 15px;
  border-top: 1px solid #f0f0f0;
}

.service-card.primary .card-action {
  border-top-color: rgba(255, 255, 255, 0.2);
}

.chat-btn {
  padding: 12px 30px;
  background: white;
  border: none;
  border-radius: 25px;
  font-size: 15px;
  font-weight: 600;
  color: #667eea;
  cursor: pointer;
  transition: all 0.3s;
}

.chat-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.phone-number {
  font-size: 20px;
  font-weight: 700;
  color: #667eea;
}

.email-address {
  font-size: 16px;
  font-weight: 600;
  color: #667eea;
}

.faq-section {
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.faq-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.faq-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.faq-more {
  font-size: 14px;
  color: #667eea;
  cursor: pointer;
  transition: color 0.3s;
}

.faq-more:hover {
  color: #764ba2;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.faq-item {
  background: #f9fafc;
  border-radius: 10px;
  overflow: hidden;
  transition: all 0.3s;
}

.faq-item:hover {
  background: #f0f3ff;
}

.faq-item.expanded {
  background: #f0f3ff;
}

.faq-question {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 18px 20px;
  cursor: pointer;
}

.faq-q {
  width: 24px;
  height: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  flex-shrink: 0;
}

.faq-question > span:nth-child(2) {
  flex: 1;
  font-size: 15px;
  font-weight: 500;
  color: #333;
}

.faq-arrow {
  font-size: 20px;
  color: #999;
  font-weight: 300;
  transition: all 0.3s;
}

.faq-item.expanded .faq-arrow {
  color: #667eea;
}

.faq-answer {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 0 20px 18px;
}

.faq-a {
  width: 24px;
  height: 24px;
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  flex-shrink: 0;
}

.faq-answer > span:nth-child(2) {
  flex: 1;
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

@media (max-width: 900px) {
  .service-cards {
    grid-template-columns: 1fr;
  }
  
  .helperhotquestion {
    padding: 20px;
  }
  
  .page-title {
    font-size: 26px;
  }
}
</style>
