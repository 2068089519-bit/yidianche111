<template>
  <div class="car-select">
    <div class="car-select-header">
      <h2>选车中心</h2>
      <p>发现您心仪的车型</p>
    </div>
    
    <div class="hot-recommend">
      <h3>🔥 热门推荐车型</h3>
      <div class="hot-cars">
        <div 
          v-for="car in hotCars" 
          :key="car.id" 
          class="hot-car-card"
          @click="goToDetail(car.id)"
        >
          <div class="car-image">
            <img :src="car.image" :alt="car.name" />
          </div>
          <div class="car-info">
            <div class="car-name">{{ car.name }}</div>
            <div class="car-price">指导价: ¥{{ car.price }}万</div>
            <div class="car-tags">
              <span v-for="tag in car.tags" :key="tag" class="car-tag">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="brand-section">
      <h3>🚗 按品牌选择</h3>
      <div class="brand-tabs">
        <div 
          v-for="brand in brands" 
          :key="brand.id" 
          :class="['brand-tab', { active: selectedBrand === brand.id }]"
          @click="selectBrand(brand.id)"
        >
          <img :src="brand.logo" :alt="brand.name" />
          <span>{{ brand.name }}</span>
        </div>
      </div>
      
      <div class="brand-cars" v-if="selectedBrandCars.length > 0">
        <div 
          v-for="car in selectedBrandCars" 
          :key="car.id" 
          class="brand-car-card"
          @click="goToDetail(car.id)"
        >
          <div class="brand-car-image">
            <img :src="car.image" :alt="car.name" />
          </div>
          <div class="brand-car-info">
            <div class="brand-car-name">{{ car.name }}</div>
            <div class="brand-car-price">指导价: ¥{{ car.price }}万</div>
            <div class="brand-car-desc">{{ car.description }}</div>
            <div class="brand-car-specs">
              <div class="spec-item">
                <span class="spec-label">油耗</span>
                <span class="spec-value">{{ car.specs.fuelConsumption }}L</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">排量</span>
                <span class="spec-value">{{ car.specs.displacement }}L</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">变速箱</span>
                <span class="spec-value">{{ car.specs.transmission }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">级别</span>
                <span class="spec-value">{{ car.specs.level }}</span>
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

interface Car {
  id: number;
  name: string;
  price: string;
  image: string;
  tags: string[];
  description: string;
  brandId: number;
  specs: {
    fuelConsumption: string;
    displacement: string;
    transmission: string;
    level: string;
  };
}

interface Brand {
  id: number;
  name: string;
  logo: string;
}

export default Vue.extend({
  name: "CarSelect",
  data() {
    return {
      selectedBrand: 1,
      brands: [] as Brand[],
      hotCars: [] as Car[],
      allCars: [] as Car[]
    };
  },
  computed: {
    selectedBrandCars(): Car[] {
      return this.allCars.filter(car => car.brandId === this.selectedBrand);
    }
  },
  created() {
    this.initData();
  },
  methods: {
    initData() {
      this.brands = [
        { id: 1, name: "奔驰", logo: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes-Benz%20logo%20simple%20icon&image_size=square" },
        { id: 2, name: "宝马", logo: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%20logo%20simple%20icon&image_size=square" },
        { id: 3, name: "奥迪", logo: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20logo%20simple%20icon&image_size=square" },
        { id: 4, name: "丰田", logo: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20logo%20simple%20icon&image_size=square" },
        { id: 5, name: "本田", logo: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honda%20logo%20simple%20icon&image_size=square" },
        { id: 6, name: "大众", logo: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Volkswagen%20logo%20simple%20icon&image_size=square" }
      ];

      this.hotCars = [
        {
          id: 1,
          name: "奔驰 E级",
          price: "43.68-55.60",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%20luxury%20sedan%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中大型车", "豪华", "舒适"],
          description: "奔驰E级是一款中大型豪华轿车，以其优雅的外观、豪华的内饰和出色的舒适性著称。",
          brandId: 1,
          specs: {
            fuelConsumption: "6.8-8.3",
            displacement: "1.5T/2.0T",
            transmission: "手自一体",
            level: "中大型车"
          }
        },
        {
          id: 2,
          name: "宝马 3系",
          price: "29.99-39.99",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%203%20Series%20sports%20sedan%20blue%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中型车", "运动", "操控"],
          description: "宝马3系是一款中型豪华运动轿车，以其出色的操控性能和驾驶乐趣著称。",
          brandId: 2,
          specs: {
            fuelConsumption: "6.2-7.2",
            displacement: "2.0T",
            transmission: "手自一体",
            level: "中型车"
          }
        },
        {
          id: 3,
          name: "奥迪 A6L",
          price: "42.79-65.68",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%20executive%20sedan%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中大型车", "商务", "科技"],
          description: "奥迪A6L是一款中大型豪华商务轿车，以其科技感十足的内饰和稳重的外观著称。",
          brandId: 3,
          specs: {
            fuelConsumption: "6.8-8.0",
            displacement: "2.0T/3.0T",
            transmission: "双离合",
            level: "中大型车"
          }
        },
        {
          id: 4,
          name: "丰田 凯美瑞",
          price: "17.98-26.98",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Camry%20family%20sedan%20silver%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中型车", "家用", "可靠"],
          description: "丰田凯美瑞是一款中型家用轿车，以其可靠性、舒适性和燃油经济性著称。",
          brandId: 4,
          specs: {
            fuelConsumption: "4.1-6.0",
            displacement: "2.0L/2.5L",
            transmission: "CVT/手自一体",
            level: "中型车"
          }
        }
      ];

      this.allCars = [
        {
          id: 1,
          name: "奔驰 E级",
          price: "43.68-55.60",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%20luxury%20sedan%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中大型车", "豪华", "舒适"],
          description: "奔驰E级是一款中大型豪华轿车，以其优雅的外观、豪华的内饰和出色的舒适性著称。搭载1.5T和2.0T发动机，提供出色的动力表现。",
          brandId: 1,
          specs: {
            fuelConsumption: "6.8-8.3",
            displacement: "1.5T/2.0T",
            transmission: "手自一体",
            level: "中大型车"
          }
        },
        {
          id: 5,
          name: "奔驰 C级",
          price: "32.52-37.73",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20C%20Class%20compact%20luxury%20sedan%20red%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中型车", "豪华", "运动"],
          description: "奔驰C级是一款中型豪华轿车，以其时尚的外观和精致的内饰著称。",
          brandId: 1,
          specs: {
            fuelConsumption: "6.3-7.2",
            displacement: "1.5T/2.0T",
            transmission: "手自一体",
            level: "中型车"
          }
        },
        {
          id: 6,
          name: "奔驰 GLC",
          price: "42.78-53.13",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20GLC%20luxury%20SUV%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中型SUV", "豪华", "越野"],
          description: "奔驰GLC是一款中型豪华SUV，以其豪华的内饰和出色的越野性能著称。",
          brandId: 1,
          specs: {
            fuelConsumption: "7.2-8.5",
            displacement: "2.0T",
            transmission: "手自一体",
            level: "中型SUV"
          }
        },
        {
          id: 2,
          name: "宝马 3系",
          price: "29.99-39.99",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%203%20Series%20sports%20sedan%20blue%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中型车", "运动", "操控"],
          description: "宝马3系是一款中型豪华运动轿车，以其出色的操控性能和驾驶乐趣著称。",
          brandId: 2,
          specs: {
            fuelConsumption: "6.2-7.2",
            displacement: "2.0T",
            transmission: "手自一体",
            level: "中型车"
          }
        },
        {
          id: 7,
          name: "宝马 5系",
          price: "43.65-56.25",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%205%20Series%20executive%20sedan%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中大型车", "豪华", "商务"],
          description: "宝马5系是一款中大型豪华轿车，以其出色的操控性能和豪华的内饰著称。",
          brandId: 2,
          specs: {
            fuelConsumption: "6.5-7.9",
            displacement: "2.0T/3.0T",
            transmission: "手自一体",
            level: "中大型车"
          }
        },
        {
          id: 8,
          name: "宝马 X5",
          price: "61.50-80.49",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%20X5%20luxury%20SUV%20silver%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中大型SUV", "豪华", "运动"],
          description: "宝马X5是一款中大型豪华SUV，以其出色的操控性能和豪华的内饰著称。",
          brandId: 2,
          specs: {
            fuelConsumption: "8.6-10.1",
            displacement: "2.0T/3.0T",
            transmission: "手自一体",
            level: "中大型SUV"
          }
        },
        {
          id: 3,
          name: "奥迪 A6L",
          price: "42.79-65.68",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%20executive%20sedan%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中大型车", "商务", "科技"],
          description: "奥迪A6L是一款中大型豪华商务轿车，以其科技感十足的内饰和稳重的外观著称。",
          brandId: 3,
          specs: {
            fuelConsumption: "6.8-8.0",
            displacement: "2.0T/3.0T",
            transmission: "双离合",
            level: "中大型车"
          }
        },
        {
          id: 9,
          name: "奥迪 A4L",
          price: "30.68-39.68",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A4L%20compact%20luxury%20sedan%20blue%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中型车", "豪华", "运动"],
          description: "奥迪A4L是一款中型豪华轿车，以其时尚的外观和科技感十足的内饰著称。",
          brandId: 3,
          specs: {
            fuelConsumption: "5.8-7.1",
            displacement: "2.0T",
            transmission: "双离合",
            level: "中型车"
          }
        },
        {
          id: 10,
          name: "奥迪 Q5L",
          price: "39.75-48.88",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20Q5L%20luxury%20SUV%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中型SUV", "豪华", "越野"],
          description: "奥迪Q5L是一款中型豪华SUV，以其豪华的内饰和出色的越野性能著称。",
          brandId: 3,
          specs: {
            fuelConsumption: "7.2-8.4",
            displacement: "2.0T",
            transmission: "双离合",
            level: "中型SUV"
          }
        },
        {
          id: 4,
          name: "丰田 凯美瑞",
          price: "17.98-26.98",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Camry%20family%20sedan%20silver%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中型车", "家用", "可靠"],
          description: "丰田凯美瑞是一款中型家用轿车，以其可靠性、舒适性和燃油经济性著称。",
          brandId: 4,
          specs: {
            fuelConsumption: "4.1-6.0",
            displacement: "2.0L/2.5L",
            transmission: "CVT/手自一体",
            level: "中型车"
          }
        },
        {
          id: 11,
          name: "丰田 汉兰达",
          price: "26.88-34.88",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Highlander%20family%20SUV%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["中型SUV", "家用", "7座"],
          description: "丰田汉兰达是一款中型家用SUV，以其可靠性、舒适性和7座布局著称。",
          brandId: 4,
          specs: {
            fuelConsumption: "8.2-8.9",
            displacement: "2.0T",
            transmission: "手自一体",
            level: "中型SUV"
          }
        },
        {
          id: 12,
          name: "丰田 RAV4",
          price: "17.68-26.38",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20RAV4%20compact%20SUV%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          tags: ["紧凑型SUV", "家用", "越野"],
          description: "丰田RAV4是一款紧凑型家用SUV，以其可靠性、舒适性和越野性能著称。",
          brandId: 4,
          specs: {
            fuelConsumption: "4.7-6.3",
            displacement: "2.0L/2.5L",
            transmission: "CVT/E-CVT",
            level: "紧凑型SUV"
          }
        }
      ];
    },
    selectBrand(brandId: number) {
      this.selectedBrand = brandId;
    },
    goToDetail(carId: number) {
      this.$router.push(`/admin/carDetail/${carId}`);
    }
  }
});
</script>

<style scoped>
.car-select {
  width: 100%;
  padding: 20px;
  background: #f5f7fa;
  min-height: 100%;
}

.car-select-header {
  text-align: center;
  padding: 30px 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  margin-bottom: 30px;
}

.car-select-header h2 {
  color: white;
  font-size: 28px;
  margin-bottom: 10px;
}

.car-select-header p {
  color: rgba(255, 255, 255, 0.8);
  font-size: 16px;
}

.hot-recommend,
.brand-section {
  background: white;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.hot-recommend h3,
.brand-section h3 {
  font-size: 20px;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #667eea;
  display: inline-block;
}

.hot-cars {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.hot-car-card {
  background: #f9fafc;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.hot-car-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.2);
}

.car-image {
  width: 100%;
  height: 180px;
  overflow: hidden;
}

.car-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.hot-car-card:hover .car-image img {
  transform: scale(1.05);
}

.car-info {
  padding: 15px;
}

.car-name {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.car-price {
  font-size: 16px;
  color: #ff6565;
  font-weight: 600;
  margin-bottom: 10px;
}

.car-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.car-tag {
  padding: 4px 10px;
  background: #e8ecf3;
  border-radius: 15px;
  font-size: 12px;
  color: #666;
}

.brand-tabs {
  display: flex;
  gap: 15px;
  overflow-x: auto;
  padding-bottom: 10px;
  margin-bottom: 20px;
}

.brand-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 15px 25px;
  background: #f9fafc;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s;
  min-width: 80px;
}

.brand-tab:hover {
  background: #e8ecf3;
}

.brand-tab.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.brand-tab img {
  width: 40px;
  height: 40px;
  margin-bottom: 8px;
}

.brand-tab span {
  font-size: 14px;
  font-weight: 500;
}

.brand-cars {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.brand-car-card {
  display: flex;
  background: #f9fafc;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.brand-car-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.15);
}

.brand-car-image {
  width: 300px;
  height: 200px;
  overflow: hidden;
  flex-shrink: 0;
}

.brand-car-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.brand-car-card:hover .brand-car-image img {
  transform: scale(1.05);
}

.brand-car-info {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.brand-car-name {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
}

.brand-car-price {
  font-size: 18px;
  color: #ff6565;
  font-weight: 600;
  margin-bottom: 10px;
}

.brand-car-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 15px;
}

.brand-car-specs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.spec-item {
  display: flex;
  flex-direction: column;
  padding: 10px;
  background: white;
  border-radius: 8px;
}

.spec-label {
  font-size: 12px;
  color: #999;
  margin-bottom: 5px;
}

.spec-value {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}
</style>
