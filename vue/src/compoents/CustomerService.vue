<template>
  <div class="customer-service" v-if="isVisible">
    <div class="cs-overlay" @click="closeService"></div>
    <div class="cs-container">
      <div class="cs-header">
        <div class="cs-title">
          <span class="cs-icon">💬</span>
          <span>在线客服</span>
        </div>
        <button class="cs-close" @click="closeService">×</button>
      </div>
      
      <div class="cs-messages" ref="messagesContainer">
        <div class="cs-message cs-message-bot" v-for="(msg, index) in messages" :key="index">
          <div class="cs-avatar">
            <span v-if="msg.type === 'bot'">🤖</span>
            <span v-else>👤</span>
          </div>
          <div class="cs-content">
            <div class="cs-bubble">{{ msg.text }}</div>
            <div class="cs-time">{{ msg.time }}</div>
          </div>
        </div>
        <div v-if="isTyping" class="cs-message cs-message-bot">
          <div class="cs-avatar">🤖</div>
          <div class="cs-content">
            <div class="cs-bubble typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="cs-quick-actions">
        <span 
          v-for="(action, index) in quickActions" 
          :key="index" 
          class="cs-quick-btn"
          @click="sendQuickMessage(action)"
        >{{ action }}</span>
      </div>
      
      <div class="cs-input-area">
        <input 
          type="text" 
          class="cs-input" 
          placeholder="请输入您的问题..." 
          v-model="inputMessage"
          @keyup.enter="sendMessage"
          ref="inputRef"
        />
        <button class="cs-send" @click="sendMessage">发送</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

interface Message {
  type: "bot" | "user";
  text: string;
  time: string;
}

export default Vue.extend({
  name: "CustomerService",
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isVisible: false,
      inputMessage: "",
      isTyping: false,
      messages: [] as Message[],
      quickActions: [
        "我想咨询购车问题",
        "查看热门车型",
        "了解价格优惠",
        "售后服务咨询",
        "其他问题"
      ],
      autoReplies: {
        "购车": "您好！关于购车问题，我来为您解答：\n\n1. 选车：您可以在首页浏览热门车型，或点击\"选车中心\"查看所有车型\n2. 价格：所有车型均为厂商指导价，具体优惠请咨询当地经销商\n3. 试驾：您可以拨打客服热线400-888-8888预约试驾\n\n请问还有其他问题吗？",
        "热门": "目前平台热门车型有：\n\n🚗 奔驰 E级 - ¥43.68万起\n🚗 宝马 3系 - ¥29.99万起\n🚗 奥迪 A6L - ¥42.79万起\n🚗 丰田 凯美瑞 - ¥17.98万起\n\n您可以点击首页\"热门在售车型\"查看详情，或告诉我您感兴趣的车型！",
        "价格": "关于价格优惠：\n\n💰 我们的价格均为厂商指导价\n💰 具体优惠活动请咨询当地经销商\n💰 二手车价格根据车况、年份、里程等因素定价\n💰 租车价格按天计算，具体请查看租车页面\n\n如有购车意向，建议您联系当地经销商获取最新报价！",
        "售后": "售后服务说明：\n\n🔧 所有新车享受厂商质保服务\n🔧 二手车部分车型可享受延保服务\n🔧 如有问题可拨打客服热线：400-888-8888\n🔧 工作时间：周一至周日 9:00-18:00\n\n请问您遇到了什么问题？",
        "其他": "感谢您的咨询！\n\n如果以上快捷问题没有解决您的疑问，您可以：\n\n📞 拨打客服热线：400-888-8888\n📧 发送邮件：service@yidianche.com\n💬 或者在这里详细描述您的问题，我会尽力为您解答！\n\n请问还有什么可以帮您的吗？"
      } as Record<string, string>
    };
  },
  watch: {
    visible: {
      handler(val: boolean) {
        this.isVisible = val;
        if (val) {
          this.$nextTick(() => {
            const input = this.$refs.inputRef as HTMLInputElement;
            if (input) input.focus();
            this.scrollToBottom();
          });
        }
      },
      immediate: true
    }
  },
  created() {
    this.initMessages();
  },
  methods: {
    initMessages() {
      this.messages = [
        {
          type: "bot",
          text: "您好！欢迎来到一点车在线客服！😊\n\n我是智能客服小助手，很高兴为您服务。\n\n您可以点击下方快捷问题，或直接输入您的问题。",
          time: this.getCurrentTime()
        }
      ];
    },
    getCurrentTime(): string {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      return `${hours}:${minutes}`;
    },
    closeService() {
      this.isVisible = false;
      this.$emit("update:visible", false);
    },
    sendQuickMessage(action: string) {
      this.inputMessage = action;
      this.sendMessage();
    },
    sendMessage() {
      const message = this.inputMessage.trim();
      if (!message) return;

      this.messages.push({
        type: "user",
        text: message,
        time: this.getCurrentTime()
      });

      this.inputMessage = "";
      this.scrollToBottom();

      this.isTyping = true;
      setTimeout(() => {
        this.isTyping = false;
        const reply = this.getAutoReply(message);
        this.messages.push({
          type: "bot",
          text: reply,
          time: this.getCurrentTime()
        });
        this.scrollToBottom();
      }, 1000 + Math.random() * 1000);
    },
    getAutoReply(message: string): string {
      const lowerMsg = message.toLowerCase();
      
      if (lowerMsg.includes("购车") || lowerMsg.includes("买车") || lowerMsg.includes("咨询")) {
        return this.autoReplies["购车"];
      }
      if (lowerMsg.includes("热门") || lowerMsg.includes("推荐") || lowerMsg.includes("车型")) {
        return this.autoReplies["热门"];
      }
      if (lowerMsg.includes("价格") || lowerMsg.includes("优惠") || lowerMsg.includes("多少钱")) {
        return this.autoReplies["价格"];
      }
      if (lowerMsg.includes("售后") || lowerMsg.includes("服务") || lowerMsg.includes("问题")) {
        return this.autoReplies["售后"];
      }
      if (lowerMsg.includes("其他") || lowerMsg.includes("帮助")) {
        return this.autoReplies["其他"];
      }
      if (lowerMsg.includes("你好") || lowerMsg.includes("您好") || lowerMsg.includes("hi") || lowerMsg.includes("hello")) {
        return "您好！很高兴为您服务！😊\n\n请问有什么可以帮您的？您可以：\n🚗 咨询购车问题\n🚗 查看热门车型\n🚗 了解价格优惠\n🚗 咨询售后服务\n\n或者直接描述您的问题！";
      }
      if (lowerMsg.includes("谢谢") || lowerMsg.includes("感谢")) {
        return "不客气！😊\n\n如果还有其他问题，随时可以问我。祝您购车愉快！🚗";
      }
      if (lowerMsg.includes("再见") || lowerMsg.includes("拜拜")) {
        return "再见！👋\n\n感谢您的咨询，祝您生活愉快，购车顺利！🚗";
      }
      
      return "感谢您的咨询！\n\n您的问题我已收到，为了更好地为您服务，建议您：\n\n📞 拨打客服热线：400-888-8888\n💬 或者尝试使用以下快捷问题：\n   • 我想咨询购车问题\n   • 查看热门车型\n   • 了解价格优惠\n   • 售后服务咨询\n\n请问您还有其他问题吗？";
    },
    scrollToBottom() {
      this.$nextTick(() => {
        const container = this.$refs.messagesContainer as HTMLElement;
        if (container) {
          container.scrollTop = container.scrollHeight;
        }
      });
    }
  }
});
</script>

<style scoped>
.customer-service {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cs-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(3px);
}

.cs-container {
  position: relative;
  width: 100%;
  max-width: 420px;
  height: 80vh;
  max-height: 600px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.cs-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.cs-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 600;
}

.cs-icon {
  font-size: 20px;
}

.cs-close {
  width: 32px;
  height: 32px;
  border: none;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 50%;
  font-size: 20px;
  cursor: pointer;
  transition: background 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cs-close:hover {
  background: rgba(255, 255, 255, 0.3);
}

.cs-messages {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
  background: #f8f9fa;
}

.cs-message {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.cs-message-bot {
  flex-direction: row;
}

.cs-message-user {
  flex-direction: row-reverse;
}

.cs-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.cs-message-user .cs-avatar {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
}

.cs-content {
  max-width: 75%;
}

.cs-bubble {
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.6;
  white-space: pre-wrap;
}

.cs-message-bot .cs-bubble {
  background: white;
  border-bottom-left-radius: 4px;
  color: #333;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.cs-message-user .cs-bubble {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-bottom-right-radius: 4px;
  color: white;
}

.cs-time {
  font-size: 11px;
  color: #999;
  margin-top: 4px;
}

.typing {
  display: flex;
  gap: 4px;
  padding: 16px;
}

.typing span {
  width: 8px;
  height: 8px;
  background: #667eea;
  border-radius: 50%;
  animation: bounce 1.4s infinite ease-in-out;
}

.typing span:nth-child(1) {
  animation-delay: -0.32s;
}

.typing span:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}

.cs-quick-actions {
  padding: 12px 16px;
  background: white;
  border-top: 1px solid #eee;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.cs-quick-btn {
  padding: 8px 14px;
  background: #f0f3ff;
  color: #667eea;
  border-radius: 20px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s;
}

.cs-quick-btn:hover {
  background: #667eea;
  color: white;
}

.cs-input-area {
  display: flex;
  gap: 10px;
  padding: 12px 16px;
  background: white;
  border-top: 1px solid #eee;
}

.cs-input {
  flex: 1;
  padding: 10px 16px;
  border: 1px solid #ddd;
  border-radius: 20px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s;
}

.cs-input:focus {
  border-color: #667eea;
}

.cs-send {
  padding: 10px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.cs-send:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.cs-messages::-webkit-scrollbar {
  width: 4px;
}

.cs-messages::-webkit-scrollbar-track {
  background: transparent;
}

.cs-messages::-webkit-scrollbar-thumb {
  background: #ddd;
  border-radius: 2px;
}

.cs-messages::-webkit-scrollbar-thumb:hover {
  background: #ccc;
}
</style>
