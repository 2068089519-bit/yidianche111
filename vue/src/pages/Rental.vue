<template>
  <div class="rental">
    <div class="rental-header">
      <h2>租车服务</h2>
      <p>便捷租车，畅享出行</p>
    </div>
    
    <div class="search-section">
      <div class="search-box">
        <div class="search-item">
          <label>取车城市</label>
          <select v-model="pickupCity">
            <option value="北京">北京</option>
            <option value="上海">上海</option>
            <option value="广州">广州</option>
            <option value="深圳">深圳</option>
            <option value="杭州">杭州</option>
            <option value="成都">成都</option>
          </select>
        </div>
        <div class="search-item">
          <label>取车日期</label>
          <input type="date" v-model="pickupDate" />
        </div>
        <div class="search-item">
          <label>还车日期</label>
          <input type="date" v-model="returnDate" />
        </div>
        <div class="search-item">
          <button class="search-btn" @click="searchCars">搜索车辆</button>
        </div>
      </div>
    </div>
    
    <div class="filter-section">
      <div class="filter-row">
        <span class="filter-label">车型筛选：</span>
        <div class="filter-options">
          <span 
            v-for="(type, index) in carTypes" 
            :key="index" 
            :class="['filter-option', { active: selectedType === type }]"
            @click="filterByType(type)"
          >{{ type }}</span>
        </div>
      </div>
    </div>
    
    <div class="car-list">
      <div 
        v-for="car in filteredCars" 
        :key="car.id" 
        class="car-card"
        @click="goToDetail(car.id)"
      >
        <div class="car-image">
          <img :src="car.image" :alt="car.name" />
          <div class="car-tag" v-if="car.isHot">热门</div>
          <div class="car-tag new-tag" v-if="car.isNew">新车</div>
        </div>
        <div class="car-info">
          <div class="car-title">
            <span class="car-name">{{ car.name }}</span>
            <span class="car-type">{{ car.type }}</span>
          </div>
          <div class="car-features">
            <span v-for="(feature, index) in car.features" :key="index" class="feature-item">{{ feature }}</span>
          </div>
          <div class="car-rules">
            <div class="rule-item">
              <span class="rule-label">座位数：</span>
              <span>{{ car.seats }}座</span>
            </div>
            <div class="rule-item">
              <span class="rule-label">变速箱：</span>
              <span>{{ car.transmission }}</span>
            </div>
            <div class="rule-item">
              <span class="rule-label">燃油类型：</span>
              <span>{{ car.fuelType }}</span>
            </div>
            <div class="rule-item">
              <span class="rule-label">排量：</span>
              <span>{{ car.displacement }}</span>
            </div>
          </div>
          <div class="car-price-section">
            <div class="price-info">
              <span class="daily-price">¥{{ car.dailyPrice }}/天</span>
              <span class="weekend-price" v-if="car.weekendPrice">周末 ¥{{ car.weekendPrice }}/天</span>
            </div>
            <div class="rental-info">
              <span class="rental-count">已租 {{ car.rentalCount }} 次</span>
              <span class="rating">评分 {{ car.rating }}分</span>
            </div>
          </div>
        </div>
        <div class="car-action">
          <button class="rent-btn" @click.stop="rentCar(car)">立即预订</button>
          <div class="rent-info">
            <span>可预订</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="empty-state" v-if="filteredCars.length === 0">
      <div class="empty-icon">🚗</div>
      <div class="empty-text">暂无符合条件的租车</div>
    </div>
    
    <div class="rental-tips">
      <h3>租车须知</h3>
      <ul>
        <li>1. 租车时需携带有效身份证件和驾驶证</li>
        <li>2. 取车时请仔细检查车辆状况，如有问题请及时反馈</li>
        <li>3. 请按时还车，逾期将产生额外费用</li>
        <li>4. 建议购买车辆保险，以保障出行安全</li>
        <li>5. 如有任何问题，请联系客服：400-888-8888</li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

interface RentalCar {
  id: number;
  name: string;
  type: string;
  image: string;
  features: string[];
  seats: number;
  transmission: string;
  fuelType: string;
  displacement: string;
  dailyPrice: number;
  weekendPrice: number | null;
  rentalCount: number;
  rating: number;
  isHot: boolean;
  isNew: boolean;
}

export default Vue.extend({
  name: "Rental",
  data() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const formatDate = (date: Date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };
    
    return {
      pickupCity: "北京",
      pickupDate: formatDate(today),
      returnDate: formatDate(tomorrow),
      selectedType: "全部",
      carTypes: ["全部", "经济型", "舒适型", "豪华型", "SUV", "MPV", "跑车"],
      cars: [] as RentalCar[]
    };
  },
  computed: {
    filteredCars(): RentalCar[] {
      return this.cars.filter(car => {
        return this.selectedType === "全部" || car.type === this.selectedType;
      });
    }
  },
  created() {
    this.initData();
  },
  methods: {
    initData() {
      this.cars = [
        {
          id: 201,
          name: "大众 朗逸",
          type: "经济型",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Volkswagen%20Lavida%20sedan%20white%20color%20front%20view%20rental%20car%20photo&image_size=landscape_4_3",
          features: ["倒车雷达", "蓝牙", "自动空调"],
          seats: 5,
          transmission: "自动",
          fuelType: "汽油",
          displacement: "1.4T",
          dailyPrice: 128,
          weekendPrice: 168,
          rentalCount: 1256,
          rating: 4.8,
          isHot: true,
          isNew: false
        },
        {
          id: 202,
          name: "丰田 卡罗拉",
          type: "经济型",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Corolla%20sedan%20silver%20color%20front%20view%20rental%20car%20photo&image_size=landscape_4_3",
          features: ["倒车影像", "蓝牙", "自动空调", "定速巡航"],
          seats: 5,
          transmission: "自动",
          fuelType: "汽油",
          displacement: "1.2T",
          dailyPrice: 138,
          weekendPrice: 178,
          rentalCount: 987,
          rating: 4.9,
          isHot: false,
          isNew: true
        },
        {
          id: 203,
          name: "别克 君威",
          type: "舒适型",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Buick%20Regal%20sedan%20black%20color%20front%20view%20rental%20car%20photo&image_size=landscape_4_3",
          features: ["真皮座椅", "倒车影像", "导航", "自动泊车", "全景天窗"],
          seats: 5,
          transmission: "自动",
          fuelType: "汽油",
          displacement: "1.5T",
          dailyPrice: 258,
          weekendPrice: 318,
          rentalCount: 756,
          rating: 4.7,
          isHot: true,
          isNew: false
        },
        {
          id: 204,
          name: "奔驰 E级",
          type: "豪华型",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%20luxury%20sedan%20black%20color%20front%20view%20rental%20car%20photo&image_size=landscape_4_3",
          features: ["真皮座椅", "导航", "全景天窗", "座椅加热", "氛围灯", "柏林之声音响"],
          seats: 5,
          transmission: "自动",
          fuelType: "汽油",
          displacement: "2.0T",
          dailyPrice: 888,
          weekendPrice: 1088,
          rentalCount: 234,
          rating: 5.0,
          isHot: false,
          isNew: true
        },
        {
          id: 205,
          name: "本田 CR-V",
          type: "SUV",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honda%20CRV%20SUV%20white%20color%20front%20view%20rental%20car%20photo&image_size=landscape_4_3",
          features: ["倒车影像", "导航", "全景天窗", "自动泊车", "座椅加热"],
          seats: 5,
          transmission: "自动",
          fuelType: "汽油",
          displacement: "1.5T",
          dailyPrice: 298,
          weekendPrice: 358,
          rentalCount: 567,
          rating: 4.8,
          isHot: true,
          isNew: false
        },
        {
          id: 206,
          name: "别克 GL8",
          type: "MPV",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Buick%20GL8%20MPV%20white%20color%20front%20view%20rental%20car%20photo&image_size=landscape_4_3",
          features: ["真皮座椅", "倒车影像", "导航", "全景天窗", "第三排座椅", "电动侧滑门"],
          seats: 7,
          transmission: "自动",
          fuelType: "汽油",
          displacement: "2.0T",
          dailyPrice: 458,
          weekendPrice: 528,
          rentalCount: 345,
          rating: 4.9,
          isHot: true,
          isNew: false
        },
        {
          id: 207,
          name: "保时捷 911",
          type: "跑车",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Porsche%20911%20sports%20car%20red%20color%20front%20view%20rental%20car%20photo&image_size=landscape_4_3",
          features: ["真皮运动座椅", "导航", "BOSE音响", "运动模式", "碳纤维内饰"],
          seats: 4,
          transmission: "自动",
          fuelType: "汽油",
          displacement: "3.0T",
          dailyPrice: 2888,
          weekendPrice: 3288,
          rentalCount: 89,
          rating: 5.0,
          isHot: false,
          isNew: true
        },
        {
          id: 208,
          name: "奥迪 A6L",
          type: "舒适型",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%20executive%20sedan%20black%20color%20front%20view%20rental%20car%20photo&image_size=landscape_4_3",
          features: ["真皮座椅", "导航", "全景天窗", "座椅加热", "氛围灯", "B&O音响"],
          seats: 5,
          transmission: "自动",
          fuelType: "汽油",
          displacement: "2.0T",
          dailyPrice: 388,
          weekendPrice: 458,
          rentalCount: 432,
          rating: 4.9,
          isHot: true,
          isNew: false
        }
      ];
    },
    filterByType(type: string) {
      this.selectedType = type;
    },
    searchCars() {
      console.log("搜索条件：", {
        pickupCity: this.pickupCity,
        pickupDate: this.pickupDate,
        returnDate: this.returnDate
      });
    },
    goToDetail(carId: number) {
      this.$router.push(`/admin/carDetail/${carId}`);
    },
    rentCar(car: RentalCar) {
      alert(`您已选择预订 ${car.name}，请联系客服完成预订：400-888-8888`);
    }
  }
});
</script>

<style scoped>
.rental {
  width: 100%;
  padding: 20px;
  background: #f5f7fa;
  min-height: 100%;
}

.rental-header {
  text-align: center;
  padding: 30px 0;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border-radius: 10px;
  margin-bottom: 30px;
}

.rental-header h2 {
  color: white;
  font-size: 28px;
  margin-bottom: 10px;
}

.rental-header p {
  color: rgba(255, 255, 255, 0.8);
  font-size: 16px;
}

.search-section {
  background: white;
  border-radius: 10px;
  padding: 25px;
  margin-bottom: 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.search-box {
  display: flex;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
}

.search-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.search-item label {
  font-size: 14px;
  color: #666;
  font-weight: 500;
}

.search-item select,
.search-item input[type="date"] {
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  color: #333;
  outline: none;
  transition: border-color 0.3s;
  min-width: 150px;
}

.search-item select:focus,
.search-item input[type="date"]:focus {
  border-color: #f5576c;
}

.search-btn {
  padding: 12px 30px;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.search-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(245, 87, 108, 0.3);
}

.filter-section {
  background: white;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.filter-row {
  display: flex;
  align-items: center;
}

.filter-label {
  font-size: 14px;
  color: #666;
  font-weight: 500;
  margin-right: 15px;
  min-width: 80px;
}

.filter-options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.filter-option {
  padding: 8px 16px;
  background: #f5f7fa;
  border-radius: 20px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.filter-option:hover {
  background: #e8ecf3;
}

.filter-option.active {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.car-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
}

.car-card {
  display: flex;
  background: white;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.car-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(240, 147, 251, 0.15);
}

.car-image {
  width: 320px;
  height: 220px;
  overflow: hidden;
  flex-shrink: 0;
  position: relative;
}

.car-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.car-card:hover .car-image img {
  transform: scale(1.05);
}

.car-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 12px;
  background: linear-gradient(135deg, #ff6b6b 0%, #ffa500 100%);
  color: white;
  font-size: 12px;
  border-radius: 4px;
  font-weight: 500;
}

.new-tag {
  left: auto;
  right: 10px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.car-info {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.car-title {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 12px;
}

.car-name {
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.car-type {
  padding: 4px 12px;
  background: #f5f7fa;
  border-radius: 4px;
  font-size: 12px;
  color: #666;
}

.car-features {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 15px;
}

.feature-item {
  padding: 4px 10px;
  background: #e8f4fd;
  border-radius: 4px;
  font-size: 12px;
  color: #4a90e2;
}

.car-rules {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 15px;
}

.rule-item {
  font-size: 13px;
  color: #666;
}

.rule-label {
  color: #999;
}

.car-price-section {
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.price-info {
  display: flex;
  align-items: baseline;
  gap: 15px;
  margin-bottom: 8px;
}

.daily-price {
  font-size: 24px;
  font-weight: 700;
  color: #f5576c;
}

.weekend-price {
  font-size: 14px;
  color: #999;
}

.rental-info {
  display: flex;
  gap: 20px;
}

.rental-count,
.rating {
  font-size: 13px;
  color: #666;
}

.car-action {
  width: 150px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-left: 1px solid #eee;
}

.rent-btn {
  width: 100%;
  padding: 12px 0;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  margin-bottom: 10px;
}

.rent-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(245, 87, 108, 0.3);
}

.rent-info {
  font-size: 12px;
  color: #11998e;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  background: white;
  border-radius: 10px;
  margin-bottom: 30px;
}

.empty-icon {
  font-size: 80px;
  margin-bottom: 20px;
}

.empty-text {
  font-size: 18px;
  color: #999;
}

.rental-tips {
  background: white;
  border-radius: 10px;
  padding: 25px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.rental-tips h3 {
  font-size: 18px;
  color: #333;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 2px solid #f093fb;
  display: inline-block;
}

.rental-tips ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.rental-tips li {
  font-size: 14px;
  color: #666;
  line-height: 2;
  padding-left: 20px;
  position: relative;
}

.rental-tips li::before {
  content: "•";
  position: absolute;
  left: 0;
  color: #f5576c;
  font-weight: bold;
}
</style>
