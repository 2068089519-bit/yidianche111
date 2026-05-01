<template>
  <div class="secondhand">
    <div class="secondhand-header">
      <h2>二手车市场</h2>
      <p>发现超值二手车，开启您的驾驶之旅</p>
    </div>
    
    <div class="filter-section">
      <div class="filter-row">
        <span class="filter-label">品牌筛选：</span>
        <div class="filter-options">
          <span 
            v-for="(brand, index) in brands" 
            :key="index" 
            :class="['filter-option', { active: selectedBrand === brand }]"
            @click="filterByBrand(brand)"
          >{{ brand }}</span>
        </div>
      </div>
      <div class="filter-row">
        <span class="filter-label">价格区间：</span>
        <div class="filter-options">
          <span 
            v-for="(range, index) in priceRanges" 
            :key="index" 
            :class="['filter-option', { active: selectedPriceRange === range }]"
            @click="filterByPrice(range)"
          >{{ range }}</span>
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
          <div class="car-tag" v-if="car.isNew">新上架</div>
        </div>
        <div class="car-info">
          <div class="car-title">
            <span class="car-name">{{ car.name }}</span>
            <span class="car-year">{{ car.year }}年上牌</span>
          </div>
          <div class="car-details">
            <span class="detail-item">{{ car.mileage }}万公里</span>
            <span class="detail-item">{{ car.transmission }}</span>
            <span class="detail-item">{{ car.fuelType }}</span>
            <span class="detail-item">{{ car.city }}</span>
          </div>
          <div class="car-price-row">
            <span class="car-price">¥{{ car.price }}万</span>
            <span class="car-original-price">新车价 ¥{{ car.originalPrice }}万</span>
          </div>
          <div class="car-seller">
            <span class="seller-label">卖家：</span>
            <span class="seller-name">{{ car.sellerName }}</span>
            <span class="seller-phone">{{ car.sellerPhone }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="empty-state" v-if="filteredCars.length === 0">
      <div class="empty-icon">🚗</div>
      <div class="empty-text">暂无符合条件的二手车</div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

interface SecondhandCar {
  id: number;
  name: string;
  price: string;
  originalPrice: string;
  image: string;
  year: string;
  mileage: string;
  transmission: string;
  fuelType: string;
  city: string;
  brand: string;
  isNew: boolean;
  sellerName: string;
  sellerPhone: string;
}

export default Vue.extend({
  name: "Secondhand",
  data() {
    return {
      selectedBrand: "全部",
      selectedPriceRange: "全部",
      brands: ["全部", "奔驰", "宝马", "奥迪", "丰田", "本田", "大众"],
      priceRanges: ["全部", "5万以下", "5-10万", "10-20万", "20-30万", "30万以上"],
      cars: [] as SecondhandCar[]
    };
  },
  computed: {
    filteredCars(): SecondhandCar[] {
      return this.cars.filter(car => {
        let brandMatch = this.selectedBrand === "全部" || car.brand === this.selectedBrand;
        let priceMatch = true;
        const price = parseFloat(car.price);
        
        if (this.selectedPriceRange !== "全部") {
          if (this.selectedPriceRange === "5万以下") {
            priceMatch = price < 5;
          } else if (this.selectedPriceRange === "5-10万") {
            priceMatch = price >= 5 && price < 10;
          } else if (this.selectedPriceRange === "10-20万") {
            priceMatch = price >= 10 && price < 20;
          } else if (this.selectedPriceRange === "20-30万") {
            priceMatch = price >= 20 && price < 30;
          } else if (this.selectedPriceRange === "30万以上") {
            priceMatch = price >= 30;
          }
        }
        
        return brandMatch && priceMatch;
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
          id: 101,
          name: "奔驰 E级 2020款 E300L",
          price: "28.5",
          originalPrice: "49.8",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%202020%20model%20black%20color%20front%20view%20used%20car%20photo&image_size=landscape_4_3",
          year: "2020",
          mileage: "3.5",
          transmission: "手自一体",
          fuelType: "汽油",
          city: "北京",
          brand: "奔驰",
          isNew: true,
          sellerName: "张先生",
          sellerPhone: "138****8888"
        },
        {
          id: 102,
          name: "宝马 3系 2019款 320Li",
          price: "18.8",
          originalPrice: "32.5",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%203%20Series%202019%20model%20white%20color%20front%20view%20used%20car%20photo&image_size=landscape_4_3",
          year: "2019",
          mileage: "4.2",
          transmission: "手自一体",
          fuelType: "汽油",
          city: "上海",
          brand: "宝马",
          isNew: false,
          sellerName: "李女士",
          sellerPhone: "139****6666"
        },
        {
          id: 103,
          name: "奥迪 A6L 2018款 35 TFSI",
          price: "22.5",
          originalPrice: "40.3",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%202018%20model%20silver%20color%20front%20view%20used%20car%20photo&image_size=landscape_4_3",
          year: "2018",
          mileage: "5.8",
          transmission: "双离合",
          fuelType: "汽油",
          city: "广州",
          brand: "奥迪",
          isNew: true,
          sellerName: "王先生",
          sellerPhone: "137****9999"
        },
        {
          id: 104,
          name: "丰田 凯美瑞 2019款 2.5G",
          price: "13.8",
          originalPrice: "21.9",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Camry%202019%20model%20blue%20color%20front%20view%20used%20car%20photo&image_size=landscape_4_3",
          year: "2019",
          mileage: "3.2",
          transmission: "手自一体",
          fuelType: "汽油",
          city: "深圳",
          brand: "丰田",
          isNew: false,
          sellerName: "陈女士",
          sellerPhone: "136****7777"
        },
        {
          id: 105,
          name: "本田 雅阁 2020款 260TURBO",
          price: "14.5",
          originalPrice: "19.9",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honda%20Accord%202020%20model%20red%20color%20front%20view%20used%20car%20photo&image_size=landscape_4_3",
          year: "2020",
          mileage: "2.8",
          transmission: "CVT",
          fuelType: "汽油",
          city: "杭州",
          brand: "本田",
          isNew: true,
          sellerName: "刘先生",
          sellerPhone: "135****5555"
        },
        {
          id: 106,
          name: "大众 迈腾 2019款 330TSI",
          price: "12.6",
          originalPrice: "22.9",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Volkswagen%20Magotan%202019%20model%20black%20color%20front%20view%20used%20car%20photo&image_size=landscape_4_3",
          year: "2019",
          mileage: "4.5",
          transmission: "双离合",
          fuelType: "汽油",
          city: "成都",
          brand: "大众",
          isNew: false,
          sellerName: "赵女士",
          sellerPhone: "134****4444"
        },
        {
          id: 107,
          name: "奔驰 C级 2021款 C260L",
          price: "26.8",
          originalPrice: "35.1",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20C%20Class%202021%20model%20white%20color%20front%20view%20used%20car%20photo&image_size=landscape_4_3",
          year: "2021",
          mileage: "1.5",
          transmission: "手自一体",
          fuelType: "汽油+48V轻混",
          city: "北京",
          brand: "奔驰",
          isNew: true,
          sellerName: "孙先生",
          sellerPhone: "133****3333"
        },
        {
          id: 108,
          name: "宝马 5系 2018款 525Li",
          price: "31.5",
          originalPrice: "43.7",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%205%20Series%202018%20model%20black%20color%20front%20view%20used%20car%20photo&image_size=landscape_4_3",
          year: "2018",
          mileage: "6.2",
          transmission: "手自一体",
          fuelType: "汽油",
          city: "上海",
          brand: "宝马",
          isNew: false,
          sellerName: "周女士",
          sellerPhone: "132****2222"
        }
      ];
    },
    filterByBrand(brand: string) {
      this.selectedBrand = brand;
    },
    filterByPrice(range: string) {
      this.selectedPriceRange = range;
    },
    goToDetail(carId: number) {
      this.$router.push(`/admin/carDetail/${carId}`);
    }
  }
});
</script>

<style scoped>
.secondhand {
  width: 100%;
  padding: 20px;
  background: #f5f7fa;
  min-height: 100%;
}

.secondhand-header {
  text-align: center;
  padding: 30px 0;
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
  border-radius: 10px;
  margin-bottom: 30px;
}

.secondhand-header h2 {
  color: white;
  font-size: 28px;
  margin-bottom: 10px;
}

.secondhand-header p {
  color: rgba(255, 255, 255, 0.8);
  font-size: 16px;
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
  margin-bottom: 15px;
}

.filter-row:last-child {
  margin-bottom: 0;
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
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
  color: white;
}

.car-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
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
  box-shadow: 0 8px 25px rgba(17, 153, 142, 0.15);
}

.car-image {
  width: 300px;
  height: 200px;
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
  margin-bottom: 10px;
}

.car-name {
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.car-year {
  font-size: 14px;
  color: #999;
}

.car-details {
  display: flex;
  gap: 20px;
  margin-bottom: 15px;
}

.detail-item {
  font-size: 14px;
  color: #666;
  padding: 4px 12px;
  background: #f5f7fa;
  border-radius: 4px;
}

.car-price-row {
  display: flex;
  align-items: baseline;
  gap: 15px;
  margin-bottom: 10px;
}

.car-price {
  font-size: 24px;
  font-weight: 700;
  color: #ff6565;
}

.car-original-price {
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
}

.car-seller {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.seller-label {
  font-size: 14px;
  color: #666;
}

.seller-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.seller-phone {
  font-size: 14px;
  color: #11998e;
  font-weight: 500;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  background: white;
  border-radius: 10px;
}

.empty-icon {
  font-size: 80px;
  margin-bottom: 20px;
}

.empty-text {
  font-size: 18px;
  color: #999;
}
</style>
