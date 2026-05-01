<template>
  <div class="login">
    <div class="login-bg">
      <div class="bg-shape shape-1"></div>
      <div class="bg-shape shape-2"></div>
      <div class="bg-shape shape-3"></div>
    </div>
    
    <div class="login-container">
      <div class="login-left">
        <div class="logo-section">
          <div class="logo-icon">🚗</div>
          <div class="logo-text">
            <h1 class="logo-title">一点车</h1>
            <p class="logo-subtitle">您的理想座驾，从这里开始</p>
          </div>
        </div>
        
        <div class="welcome-section">
          <h2 class="welcome-title">欢迎回来</h2>
          <p class="welcome-desc">登录您的账号，继续探索更多精彩车型</p>
          
          <div class="features-list">
            <div class="feature-item">
              <span class="feature-icon">✓</span>
              <span class="feature-text">精选全球优质车型</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">✓</span>
              <span class="feature-text">专业的购车咨询服务</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">✓</span>
              <span class="feature-text">二手车市场一站式服务</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="login-right">
        <div class="login-card">
          <div class="card-header">
            <h3 class="card-title">账号登录</h3>
            <p class="card-subtitle">请输入您的账号信息</p>
          </div>
          
          <div class="card-body">
            <div class="form-group">
              <label class="form-label">邮箱账号</label>
              <div class="input-wrapper">
                <span class="input-icon">📧</span>
                <input 
                  type="email" 
                  v-model="email"
                  placeholder="请输入您的邮箱账号" 
                  class="form-input"
                />
              </div>
              <div class="form-error" v-if="emailError">{{ emailError }}</div>
            </div>
            
            <div class="form-group">
              <div class="label-row">
                <label class="form-label">登录密码</label>
                <span class="forgot-link" @click="forgotPassword">忘记密码？</span>
              </div>
              <div class="input-wrapper">
                <span class="input-icon">🔒</span>
                <input 
                  :type="showPassword ? 'text' : 'password'" 
                  v-model="password"
                  placeholder="请输入您的密码" 
                  class="form-input"
                />
                <span class="toggle-password" @click="togglePassword">
                  {{ showPassword ? '🙈' : '👁️' }}
                </span>
              </div>
              <div class="form-error" v-if="passwordError">{{ passwordError }}</div>
            </div>
            
            <div class="form-remember">
              <label class="checkbox-wrapper">
                <input type="checkbox" v-model="rememberMe" class="checkbox-input" />
                <span class="checkbox-custom"></span>
                <span class="checkbox-label">十天内免登录</span>
              </label>
            </div>
            
            <div class="form-actions">
              <button 
                class="login-btn" 
                :class="{ loading: isLoading }"
                @click="handleLogin"
              >
                <span v-if="!isLoading">立即登录</span>
                <span v-else class="loading-spinner">
                  <span class="spinner-dot"></span>
                  <span class="spinner-dot"></span>
                  <span class="spinner-dot"></span>
                </span>
              </button>
            </div>
            
            <div class="form-divider">
              <span class="divider-line"></span>
              <span class="divider-text">或者</span>
              <span class="divider-line"></span>
            </div>
            
            <div class="social-login">
              <button class="social-btn wechat" @click="loginWithWechat">
                <span class="social-icon">💬</span>
                <span>微信登录</span>
              </button>
              <button class="social-btn phone" @click="loginWithPhone">
                <span class="social-icon">📱</span>
                <span>手机号登录</span>
              </button>
            </div>
          </div>
          
          <div class="card-footer">
            <p class="footer-text">
              还没有账号？
              <span class="register-link" @click="gotoRegister">立即注册</span>
            </p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="login-footer">
      <p class="footer-copyright">© 2024 一点车. All rights reserved.</p>
      <div class="footer-links">
        <span class="footer-link">用户协议</span>
        <span class="footer-link">隐私政策</span>
        <span class="footer-link">帮助中心</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "Login",
  data() {
    return {
      email: "",
      password: "",
      rememberMe: true,
      showPassword: false,
      isLoading: false,
      emailError: "",
      passwordError: ""
    };
  },
  methods: {
    togglePassword() {
      this.showPassword = !this.showPassword;
    },
    gotoRegister() {
      this.$router.push({ path: "/register" });
    },
    forgotPassword() {
      alert("请联系客服重置密码：400-888-8888");
    },
    loginWithWechat() {
      alert("微信登录功能开发中...");
    },
    loginWithPhone() {
      alert("手机号登录功能开发中...");
    },
    validateForm() {
      let isValid = true;
      this.emailError = "";
      this.passwordError = "";
      
      if (!this.email) {
        this.emailError = "请输入邮箱账号";
        isValid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
        this.emailError = "请输入有效的邮箱地址";
        isValid = false;
      }
      
      if (!this.password) {
        this.passwordError = "请输入密码";
        isValid = false;
      } else if (this.password.length < 6) {
        this.passwordError = "密码长度不能少于6位";
        isValid = false;
      }
      
      return isValid;
    },
    handleLogin() {
      if (!this.validateForm()) {
        return;
      }
      
      this.isLoading = true;
      
      setTimeout(() => {
        this.isLoading = false;
        console.log("登录成功，邮箱:", this.email);
        this.$router.push({ path: "/admin/home" });
      }, 1500);
    }
  }
});
</script>

<style scoped>
.login {
  width: 100%;
  height: 100vh;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.login-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  z-index: 0;
}

.bg-shape {
  position: absolute;
  border-radius: 50%;
  opacity: 0.1;
  animation: float 20s infinite ease-in-out;
}

.shape-1 {
  width: 400px;
  height: 400px;
  background: white;
  top: -100px;
  left: -100px;
  animation-delay: 0s;
}

.shape-2 {
  width: 300px;
  height: 300px;
  background: white;
  bottom: -50px;
  right: -50px;
  animation-delay: -5s;
}

.shape-3 {
  width: 200px;
  height: 200px;
  background: white;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation-delay: -10s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-30px) rotate(180deg);
  }
}

.login-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  z-index: 1;
  position: relative;
}

.login-left {
  flex: 1;
  max-width: 500px;
  padding: 40px;
  color: white;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 60px;
}

.logo-icon {
  font-size: 48px;
  background: rgba(255, 255, 255, 0.2);
  width: 80px;
  height: 80px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
}

.logo-title {
  font-size: 32px;
  font-weight: 700;
  margin: 0;
  margin-bottom: 5px;
}

.logo-subtitle {
  font-size: 14px;
  opacity: 0.8;
  margin: 0;
}

.welcome-section {
  margin-bottom: 40px;
}

.welcome-title {
  font-size: 42px;
  font-weight: 700;
  margin: 0;
  margin-bottom: 15px;
  line-height: 1.2;
}

.welcome-desc {
  font-size: 18px;
  opacity: 0.9;
  margin: 0;
  margin-bottom: 40px;
}

.features-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.feature-icon {
  width: 24px;
  height: 24px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}

.feature-text {
  font-size: 15px;
  opacity: 0.9;
}

.login-right {
  flex: 1;
  max-width: 480px;
  display: flex;
  justify-content: center;
}

.login-card {
  background: white;
  border-radius: 24px;
  padding: 50px 40px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(20px);
}

.card-header {
  text-align: center;
  margin-bottom: 35px;
}

.card-title {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin: 0;
  margin-bottom: 8px;
}

.card-subtitle {
  font-size: 14px;
  color: #999;
  margin: 0;
}

.form-group {
  margin-bottom: 24px;
}

.label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.form-label {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.forgot-link {
  font-size: 13px;
  color: #667eea;
  cursor: pointer;
  transition: color 0.3s;
}

.forgot-link:hover {
  color: #764ba2;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 16px;
  font-size: 18px;
  color: #999;
  z-index: 1;
}

.form-input {
  width: 100%;
  height: 52px;
  padding: 0 45px;
  border: 2px solid #e8ecf3;
  border-radius: 12px;
  font-size: 15px;
  color: #333;
  transition: all 0.3s;
  background: #f9fafc;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  background: white;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
}

.form-input::placeholder {
  color: #aaa;
}

.toggle-password {
  position: absolute;
  right: 16px;
  font-size: 18px;
  cursor: pointer;
  transition: transform 0.3s;
}

.toggle-password:hover {
  transform: scale(1.1);
}

.form-error {
  font-size: 12px;
  color: #ff6565;
  margin-top: 8px;
  padding-left: 4px;
}

.form-remember {
  margin-bottom: 30px;
}

.checkbox-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.checkbox-input {
  display: none;
}

.checkbox-custom {
  width: 20px;
  height: 20px;
  border: 2px solid #ddd;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  flex-shrink: 0;
}

.checkbox-input:checked + .checkbox-custom {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: #667eea;
}

.checkbox-input:checked + .checkbox-custom::after {
  content: '✓';
  color: white;
  font-size: 14px;
  font-weight: bold;
}

.checkbox-label {
  font-size: 14px;
  color: #666;
}

.form-actions {
  margin-bottom: 25px;
}

.login-btn {
  width: 100%;
  height: 52px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
}

.login-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.login-btn:hover::before {
  left: 100%;
}

.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
}

.login-btn:active {
  transform: translateY(0);
}

.login-btn.loading {
  cursor: not-allowed;
  opacity: 0.8;
}

.loading-spinner {
  display: flex;
  gap: 5px;
  justify-content: center;
}

.spinner-dot {
  width: 8px;
  height: 8px;
  background: white;
  border-radius: 50%;
  animation: bounce 1.4s infinite ease-in-out;
}

.spinner-dot:nth-child(1) {
  animation-delay: -0.32s;
}

.spinner-dot:nth-child(2) {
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

.form-divider {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 25px;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: #e8ecf3;
}

.divider-text {
  font-size: 13px;
  color: #999;
}

.social-login {
  display: flex;
  gap: 15px;
}

.social-btn {
  flex: 1;
  height: 48px;
  border: 2px solid #e8ecf3;
  background: white;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 14px;
  color: #666;
}

.social-btn:hover {
  border-color: #667eea;
  background: #f9fafc;
}

.social-icon {
  font-size: 20px;
}

.card-footer {
  text-align: center;
  margin-top: 20px;
}

.footer-text {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.register-link {
  color: #667eea;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.3s;
}

.register-link:hover {
  color: #764ba2;
}

.login-footer {
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: rgba(255, 255, 255, 0.8);
  z-index: 1;
  position: relative;
}

.footer-copyright {
  font-size: 13px;
  margin: 0;
}

.footer-links {
  display: flex;
  gap: 25px;
}

.footer-link {
  font-size: 13px;
  cursor: pointer;
  transition: color 0.3s;
}

.footer-link:hover {
  color: white;
}

@media (max-width: 1024px) {
  .login-left {
    display: none;
  }
  
  .login-container {
    padding: 20px;
  }
  
  .login-card {
    padding: 40px 30px;
  }
  
  .welcome-title {
    font-size: 32px;
  }
  
  .login-footer {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }
}

@media (max-width: 480px) {
  .login-container {
    padding: 15px;
  }
  
  .login-card {
    padding: 30px 20px;
    border-radius: 16px;
  }
  
  .card-title {
    font-size: 24px;
  }
  
  .social-login {
    flex-direction: column;
  }
}
</style>
