<template>
  <div class="car-detail">
    <div class="detail-header">
      <div class="header-back" @click="goBack">
        <span class="back-icon">←</span>
        <span>返回</span>
      </div>
    </div>
    
    <div class="detail-content" v-if="car">
      <div class="car-gallery">
        <div class="main-image">
          <img :src="car.mainImage" :alt="car.name" />
        </div>
        <div class="thumb-images">
          <div 
            v-for="(img, index) in car.images" 
            :key="index" 
            :class="['thumb-item', { active: selectedImageIndex === index }]"
            @click="selectImage(index)"
          >
            <img :src="img" :alt="`${car.name} ${index + 1}`" />
          </div>
        </div>
      </div>
      
      <div class="car-info-section">
        <div class="car-title-section">
          <div class="car-name-row">
            <h1 class="car-name">{{ car.name }}</h1>
            <div class="car-tags">
              <span v-for="tag in car.tags" :key="tag" class="car-tag">{{ tag }}</span>
            </div>
          </div>
          <div class="car-price-row">
            <span class="car-price">指导价: ¥{{ car.price }}万</span>
            <span class="car-price-range">{{ car.priceRange }}</span>
          </div>
        </div>
        
        <div class="car-specs-grid">
          <div class="spec-item" v-for="(spec, index) in carSpecs" :key="index">
            <span class="spec-label">{{ spec.label }}</span>
            <span class="spec-value">{{ spec.value }}</span>
          </div>
        </div>
        
        <div class="car-actions">
          <button class="action-btn primary" @click="contactDealer">咨询经销商</button>
          <button class="action-btn secondary" @click="compareCar">加入对比</button>
          <button class="action-btn secondary" @click="favoriteCar">收藏车型</button>
        </div>
      </div>
      
      <div class="detail-tabs">
        <div class="tabs-header">
          <div 
            v-for="(tab, index) in tabs" 
            :key="index" 
            :class="['tab-item', { active: activeTab === index }]"
            @click="switchTab(index)"
          >{{ tab.name }}</div>
        </div>
        
        <div class="tabs-content">
          <div v-if="activeTab === 0" class="tab-panel">
            <h3>车型概述</h3>
            <p class="car-description">{{ car.description }}</p>
            
            <h3>核心优势</h3>
            <div class="advantages-grid">
              <div v-for="(adv, index) in car.advantages" :key="index" class="advantage-item">
                <div class="adv-icon">{{ adv.icon }}</div>
                <div class="adv-title">{{ adv.title }}</div>
                <div class="adv-desc">{{ adv.description }}</div>
              </div>
            </div>
          </div>
          
          <div v-if="activeTab === 1" class="tab-panel">
            <h3>详细参数配置</h3>
            <div class="params-table">
              <div class="param-group" v-for="(group, gIndex) in paramGroups" :key="gIndex">
                <div class="group-title">{{ group.name }}</div>
                <div class="group-items">
                  <div v-for="(item, iIndex) in group.items" :key="iIndex" class="param-row">
                    <span class="param-label">{{ item.label }}</span>
                    <span class="param-value">{{ item.value }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div v-if="activeTab === 2" class="tab-panel">
            <h3>车型图片</h3>
            <div class="gallery-grid">
              <div v-for="(img, index) in car.images" :key="index" class="gallery-item">
                <img :src="img" :alt="`${car.name} ${index + 1}`" />
              </div>
            </div>
          </div>
          
          <div v-if="activeTab === 3" class="tab-panel">
            <h3>用户评价</h3>
            <div class="reviews-list">
              <div v-for="(review, index) in car.reviews" :key="index" class="review-item">
                <div class="review-header">
                  <div class="user-avatar">{{ review.userName.charAt(0) }}</div>
                  <div class="user-info">
                    <div class="user-name">{{ review.userName }}</div>
                    <div class="review-date">{{ review.date }}</div>
                  </div>
                  <div class="review-rating">
                    <span class="rating-stars">★★★★★</span>
                    <span class="rating-score">{{ review.rating }}分</span>
                  </div>
                </div>
                <div class="review-content">
                  <div class="review-title">{{ review.title }}</div>
                  <div class="review-text">{{ review.content }}</div>
                  <div class="review-tags">
                    <span v-for="tag in review.tags" :key="tag" class="review-tag">{{ tag }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="related-cars">
        <h3>相关推荐车型</h3>
        <div class="related-list">
          <div 
            v-for="carItem in relatedCars" 
            :key="carItem.id" 
            class="related-card"
            @click="goToDetail(carItem.id)"
          >
            <div class="related-image">
              <img :src="carItem.image" :alt="carItem.name" />
            </div>
            <div class="related-info">
              <div class="related-name">{{ carItem.name }}</div>
              <div class="related-price">¥{{ carItem.price }}万起</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="empty-state" v-else>
      <div class="empty-icon">🚗</div>
      <div class="empty-text">车型不存在或已下架</div>
      <button class="back-btn" @click="goBack">返回列表</button>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

interface Car {
  id: number;
  name: string;
  price: string;
  priceRange: string;
  mainImage: string;
  images: string[];
  tags: string[];
  description: string;
  advantages: Array<{ icon: string; title: string; description: string }>;
  specs: {
    level: string;
    bodyType: string;
    fuelType: string;
    transmission: string;
    displacement: string;
    maxPower: string;
    driveType: string;
    seats: string;
  };
  reviews: Array<{
    userName: string;
    date: string;
    rating: number;
    title: string;
    content: string;
    tags: string[];
  }>;
}

interface RelatedCar {
  id: number;
  name: string;
  price: string;
  image: string;
}

export default Vue.extend({
  name: "CarDetail",
  data() {
    return {
      car: null as Car | null,
      selectedImageIndex: 0,
      activeTab: 0,
      tabs: [
        { name: "车型概述" },
        { name: "参数配置" },
        { name: "车型图片" },
        { name: "用户评价" }
      ],
      relatedCars: [] as RelatedCar[]
    };
  },
  computed: {
    carSpecs() {
      if (!this.car) return [];
      return [
        { label: "级别", value: this.car.specs.level },
        { label: "车身结构", value: this.car.specs.bodyType },
        { label: "燃油类型", value: this.car.specs.fuelType },
        { label: "变速箱", value: this.car.specs.transmission },
        { label: "排量", value: this.car.specs.displacement },
        { label: "最大功率", value: this.car.specs.maxPower },
        { label: "驱动方式", value: this.car.specs.driveType },
        { label: "座位数", value: this.car.specs.seats }
      ];
    },
    paramGroups() {
      if (!this.car) return [];
      return [
        {
          name: "基本参数",
          items: [
            { label: "级别", value: this.car.specs.level },
            { label: "车身结构", value: this.car.specs.bodyType },
            { label: "长×宽×高(mm)", value: "4942×1860×1493" },
            { label: "轴距(mm)", value: "2939" },
            { label: "整备质量(kg)", value: "1740" }
          ]
        },
        {
          name: "发动机",
          items: [
            { label: "排量", value: this.car.specs.displacement },
            { label: "进气形式", value: "涡轮增压" },
            { label: "最大功率", value: this.car.specs.maxPower },
            { label: "最大扭矩", value: "370N·m" },
            { label: "燃油类型", value: this.car.specs.fuelType },
            { label: "燃油标号", value: "95号" }
          ]
        },
        {
          name: "变速箱",
          items: [
            { label: "变速箱类型", value: this.car.specs.transmission },
            { label: "挡位个数", value: "9挡" }
          ]
        },
        {
          name: "底盘转向",
          items: [
            { label: "驱动方式", value: this.car.specs.driveType },
            { label: "前悬挂类型", value: "多连杆式独立悬挂" },
            { label: "后悬挂类型", value: "多连杆式独立悬挂" },
            { label: "转向类型", value: "电动助力" }
          ]
        }
      ];
    }
  },
  created() {
    this.loadCarDetail();
    this.loadRelatedCars();
  },
  methods: {
    loadCarDetail() {
      const carId = this.$route.params.id;
      
      const carsData: Record<string, Car> = {
        "1": {
          id: 1,
          name: "奔驰 E级",
          price: "43.68-55.60",
          priceRange: "厂商指导价",
          mainImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%20luxury%20sedan%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%20luxury%20sedan%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%20side%20view%20white%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%20rear%20view%20white%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20E%20Class%20interior%20luxury%20design%20professional%20car%20photo&image_size=landscape_4_3"
          ],
          tags: ["中大型车", "豪华", "舒适", "商务"],
          description: "奔驰E级是一款中大型豪华轿车，以其优雅的外观、豪华的内饰和出色的舒适性著称。搭载1.5T和2.0T发动机，提供出色的动力表现。奔驰E级在商务和家用场景中都有出色的表现，是豪华轿车市场的标杆车型之一。",
          advantages: [
            { icon: "🎨", title: "优雅设计", description: "经典的奔驰家族式设计，优雅大气，商务场合首选" },
            { icon: "🛋️", title: "豪华内饰", description: "Nappa真皮座椅，木纹饰板，营造极致豪华氛围" },
            { icon: "⚡", title: "强劲动力", description: "2.0T+9AT动力组合，平顺高效，驾乘体验一流" },
            { icon: "🛡️", title: "安全可靠", description: "奔驰智能驾驶辅助系统，全方位保障行车安全" }
          ],
          specs: {
            level: "中大型车",
            bodyType: "三厢车",
            fuelType: "汽油+48V轻混",
            transmission: "手自一体",
            displacement: "1.5T/2.0T",
            maxPower: "258马力",
            driveType: "前置后驱/四驱",
            seats: "5座"
          },
          reviews: [
            {
              userName: "张先生",
              date: "2024-03-15",
              rating: 5,
              title: "商务首选，非常满意",
              content: "作为公司商务用车，奔驰E级确实是首选。外观大气，内饰豪华，客户看到都觉得很有面子。动力平顺，舒适性一流，长途驾驶也不累。唯一的缺点就是保养费用有点高，但整体还是非常满意的。",
              tags: ["外观大气", "内饰豪华", "舒适性好"]
            },
            {
              userName: "李女士",
              date: "2024-02-20",
              rating: 4,
              title: "家用也合适",
              content: "本来以为E级太商务了，实际使用下来发现家用也很合适。空间很大，后排坐三个人也不挤。隔音效果很好，高速上很安静。就是价格有点贵，如果能优惠多一点就更好了。",
              tags: ["空间大", "隔音好", "价格略高"]
            }
          ]
        },
        "2": {
          id: 2,
          name: "宝马 3系",
          price: "29.99-39.99",
          priceRange: "厂商指导价",
          mainImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%203%20Series%20sports%20sedan%20blue%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%203%20Series%20sports%20sedan%20blue%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%203%20Series%20side%20view%20blue%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%203%20Series%20rear%20view%20blue%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%203%20Series%20interior%20sport%20design%20professional%20car%20photo&image_size=landscape_4_3"
          ],
          tags: ["中型车", "运动", "操控", "驾驶乐趣"],
          description: "宝马3系是一款中型豪华运动轿车，以其出色的操控性能和驾驶乐趣著称。搭载2.0T发动机，提供强劲的动力输出。无论是日常通勤还是周末跑山，3系都能带来极致的驾驶体验。",
          advantages: [
            { icon: "🏎️", title: "极致操控", description: "宝马经典后驱布局，精准转向，驾驶乐趣十足" },
            { icon: "⚡", title: "强劲动力", description: "2.0T+8AT黄金组合，动力响应迅速，加速性能优异" },
            { icon: "🎮", title: "科技内饰", description: "全新iDrive 8系统，大尺寸曲面屏，科技感爆棚" },
            { icon: "🏆", title: "经典传承", description: "七代3系，传承运动基因，同级操控标杆" }
          ],
          specs: {
            level: "中型车",
            bodyType: "三厢车",
            fuelType: "汽油",
            transmission: "手自一体",
            displacement: "2.0T",
            maxPower: "245马力",
            driveType: "前置后驱/四驱",
            seats: "5座"
          },
          reviews: [
            {
              userName: "王先生",
              date: "2024-03-10",
              rating: 5,
              title: "操控之王，名不虚传",
              content: "作为一个驾驶爱好者，3系绝对是首选。转向精准，底盘扎实，过弯时信心十足。动力响应很快，踩油门就有推背感。虽然内饰不如奔驰那么豪华，但科技感很强，用起来很顺手。",
              tags: ["操控好", "动力强", "科技感强"]
            }
          ]
        },
        "3": {
          id: 3,
          name: "奥迪 A6L",
          price: "42.79-65.68",
          priceRange: "厂商指导价",
          mainImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%20executive%20sedan%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%20executive%20sedan%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%20side%20view%20black%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%20rear%20view%20black%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%20interior%20tech%20design%20professional%20car%20photo&image_size=landscape_4_3"
          ],
          tags: ["中大型车", "商务", "科技", "豪华"],
          description: "奥迪A6L是一款中大型豪华商务轿车，以其科技感十足的内饰和稳重的外观著称。搭载2.0T和3.0T发动机，提供强劲的动力输出。奥迪A6L是商务人士的首选车型之一，在国内公务用车市场占据重要地位。",
          advantages: [
            { icon: "🔬", title: "科技内饰", description: "虚拟座舱+MMI双屏触控系统，科技感拉满" },
            { icon: "👔", title: "商务典范", description: "稳重大气的外观设计，商务场合尽显尊贵" },
            { icon: "⚡", title: "动力强劲", description: "3.0T V6发动机，340马力，百公里加速5.6秒" },
            { icon: "🛡️", title: "安全配置", description: "奥迪预安全系统，全场景主动安全防护" }
          ],
          specs: {
            level: "中大型车",
            bodyType: "三厢车",
            fuelType: "汽油",
            transmission: "双离合",
            displacement: "2.0T/3.0T",
            maxPower: "340马力",
            driveType: "前置前驱/四驱",
            seats: "5座"
          },
          reviews: [
            {
              userName: "刘总",
              date: "2024-02-28",
              rating: 5,
              title: "商务用车首选",
              content: "公司买了几辆A6L作为商务用车，非常满意。外观稳重大气，客户坐上去都觉得很有面子。内饰的科技感很强，虚拟座舱非常炫酷。2.0T的动力完全够用，高速行驶很稳。",
              tags: ["外观大气", "科技感强", "商务首选"]
            },
            {
              userName: "赵先生",
              date: "2024-01-15",
              rating: 4,
              title: "家用也不错",
              content: "本来是打算买给公司用的，现在自己也经常开。空间很大，后排坐三个人也不挤。双离合变速箱换挡很平顺，油耗也不高。唯一不满意的就是内饰的塑料感有点重。",
              tags: ["空间大", "动力平顺", "油耗低"]
            }
          ]
        },
        "4": {
          id: 4,
          name: "丰田 凯美瑞",
          price: "17.98-26.98",
          priceRange: "厂商指导价",
          mainImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Camry%20family%20sedan%20silver%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Camry%20family%20sedan%20silver%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Camry%20side%20view%20silver%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Camry%20rear%20view%20silver%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Camry%20interior%20comfortable%20design%20professional%20car%20photo&image_size=landscape_4_3"
          ],
          tags: ["中型车", "家用", "可靠", "省油"],
          description: "丰田凯美瑞是一款中型家用轿车，以其可靠性、舒适性和燃油经济性著称。搭载2.0L和2.5L自然吸气发动机以及混动系统，提供平顺的驾驶体验。凯美瑞是全球最畅销的中型车之一，深受家庭用户喜爱。",
          advantages: [
            { icon: "🛡️", title: "品质可靠", description: "丰田TNGA架构，全球品质标准，开不坏的丰田" },
            { icon: "⛽", title: "经济省油", description: "混动版综合油耗低至4.1L/100km，用车成本低" },
            { icon: "🛋️", title: "舒适平顺", description: "自然吸气发动机+CVT变速箱，驾乘平顺舒适" },
            { icon: "💰", title: "性价比高", description: "18万起售，配置丰富，家用轿车首选" }
          ],
          specs: {
            level: "中型车",
            bodyType: "三厢车",
            fuelType: "汽油/混动",
            transmission: "CVT/手自一体",
            displacement: "2.0L/2.5L",
            maxPower: "209马力",
            driveType: "前置前驱",
            seats: "5座"
          },
          reviews: [
            {
              userName: "陈女士",
              date: "2024-03-05",
              rating: 5,
              title: "家用神车，非常满意",
              content: "买凯美瑞主要是为了家用，现在用了半年非常满意。混动版油耗真的很低，市区开才5个油左右。空间很大，后排坐三个人也不挤。保养费用也便宜，丰田的品质确实让人放心。",
              tags: ["油耗低", "空间大", "品质可靠"]
            },
            {
              userName: "周先生",
              date: "2024-02-10",
              rating: 4,
              title: "动力够用，舒适性好",
              content: "2.0L的动力虽然不算强劲，但日常家用完全够用。CVT变速箱非常平顺，几乎感觉不到顿挫。隔音效果不错，高速上很安静。唯一的缺点就是内饰的科技感一般，塑料感有点重。",
              tags: ["动力平顺", "舒适性好", "隔音不错"]
            }
          ]
        },
        "5": {
          id: 5,
          name: "奔驰 C级",
          price: "32.52-37.73",
          priceRange: "厂商指导价",
          mainImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20C%20Class%20compact%20luxury%20sedan%20red%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20C%20Class%20compact%20luxury%20sedan%20red%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20C%20Class%20side%20view%20red%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20C%20Class%20rear%20view%20red%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20C%20Class%20interior%20luxury%20design%20professional%20car%20photo&image_size=landscape_4_3"
          ],
          tags: ["中型车", "豪华", "运动", "时尚"],
          description: "奔驰C级是一款中型豪华轿车，以其时尚的外观和精致的内饰著称。搭载1.5T+48V轻混和2.0T发动机，提供出色的动力表现。奔驰C级是年轻人追求豪华品牌的首选，既有面子又有实力。",
          advantages: [
            { icon: "✨", title: "时尚外观", description: "小S级外观设计，LED大灯，时尚动感" },
            { icon: "💎", title: "精致内饰", description: "64色氛围灯，柏林之声音响，豪华氛围感拉满" },
            { icon: "⚡", title: "动力充沛", description: "1.5T+48V轻混系统，动力响应快，油耗经济" },
            { icon: "🌟", title: "品牌价值", description: "三叉星徽标，彰显身份与品位" }
          ],
          specs: {
            level: "中型车",
            bodyType: "三厢车",
            fuelType: "汽油+48V轻混",
            transmission: "手自一体",
            displacement: "1.5T/2.0T",
            maxPower: "204马力",
            driveType: "前置后驱/四驱",
            seats: "5座"
          },
          reviews: [
            {
              userName: "林小姐",
              date: "2024-03-12",
              rating: 5,
              title: "女生首选，颜值爆表",
              content: "看了很多车最后还是选了C级，红色真的太好看了！内饰的氛围灯晚上特别漂亮，柏林之声音响效果也很棒。虽然是1.5T的，但动力完全够用，油门响应很积极。女生开真的很合适。",
              tags: ["外观好看", "内饰精致", "动力够用"]
            },
            {
              userName: "吴先生",
              date: "2024-02-25",
              rating: 4,
              title: "品牌价值大于产品力",
              content: "买C级主要是冲着奔驰的牌子。外观和内饰确实很漂亮，开出去有面子。但1.5T的动力确实有点弱，急加速的时候发动机声音也比较大。如果预算够还是建议上C260L或C300L。",
              tags: ["外观好看", "品牌有面", "动力一般"]
            }
          ]
        },
        "6": {
          id: 6,
          name: "奔驰 GLC",
          price: "42.78-53.13",
          priceRange: "厂商指导价",
          mainImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20GLC%20luxury%20SUV%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20GLC%20luxury%20SUV%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20GLC%20side%20view%20black%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20GLC%20rear%20view%20black%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20GLC%20interior%20luxury%20design%20professional%20car%20photo&image_size=landscape_4_3"
          ],
          tags: ["中型SUV", "豪华", "越野", "家用"],
          description: "奔驰GLC是一款中型豪华SUV，以其豪华的内饰和出色的越野性能著称。搭载2.0T发动机，提供强劲的动力输出。GLC既有SUV的实用性，又有奔驰的豪华品质，是家庭用户的理想选择。",
          advantages: [
            { icon: "🏔️", title: "四驱越野", description: "4MATIC四驱系统，多种驾驶模式，轻松应对复杂路况" },
            { icon: "🛋️", title: "豪华舒适", description: "真皮座椅，空气悬挂，乘坐体验一流" },
            { icon: "👨‍👩‍👧‍👦", title: "家用首选", description: "5座布局，后备箱空间大，满足家庭出行需求" },
            { icon: "🔧", title: "品质可靠", description: "奔驰品质，全球联保，售后服务有保障" }
          ],
          specs: {
            level: "中型SUV",
            bodyType: "SUV",
            fuelType: "汽油+48V轻混",
            transmission: "手自一体",
            displacement: "2.0T",
            maxPower: "258马力",
            driveType: "前置四驱",
            seats: "5座"
          },
          reviews: [
            {
              userName: "黄先生",
              date: "2024-03-08",
              rating: 5,
              title: "家用豪华SUV首选",
              content: "对比了X3和Q5L最后还是选了GLC。内饰确实是最豪华的，氛围灯晚上特别漂亮。2.0T的动力很充沛，四驱系统过弯也很稳。空间很大，后排坐三个成年人也不挤，家用非常合适。",
              tags: ["内饰豪华", "动力充沛", "空间大"]
            },
            {
              userName: "郑女士",
              date: "2024-02-18",
              rating: 4,
              title: "外观大气，品牌有面",
              content: "GLC的外观真的很大气，三叉星标也很有辨识度。内饰的质感很好，用料很扎实。唯一不满意的就是价格有点贵，而且优惠力度不大。如果预算够的话还是很值得买的。",
              tags: ["外观大气", "内饰精致", "价格略高"]
            }
          ]
        },
        "7": {
          id: 7,
          name: "宝马 5系",
          price: "43.65-56.25",
          priceRange: "厂商指导价",
          mainImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%205%20Series%20executive%20sedan%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%205%20Series%20executive%20sedan%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%205%20Series%20side%20view%20white%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%205%20Series%20rear%20view%20white%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%205%20Series%20interior%20luxury%20design%20professional%20car%20photo&image_size=landscape_4_3"
          ],
          tags: ["中大型车", "豪华", "商务", "运动"],
          description: "宝马5系是一款中大型豪华轿车，以其出色的操控性能和豪华的内饰著称。搭载2.0T和3.0T发动机，提供强劲的动力输出。5系是宝马的旗舰轿车，在运动与舒适之间找到了完美平衡，商务和家用两相宜。",
          advantages: [
            { icon: "🏎️", title: "运动基因", description: "宝马精髓，精准操控，50:50前后配重" },
            { icon: "🛋️", title: "豪华舒适", description: "真皮座椅，哈曼卡顿音响，行政级享受" },
            { icon: "⚡", title: "强劲动力", description: "3.0T直列六缸，340马力，百公里加速5.1秒" },
            { icon: "🎮", title: "科技配置", description: "IDrive 7系统，手势控制，全液晶仪表盘" }
          ],
          specs: {
            level: "中大型车",
            bodyType: "三厢车",
            fuelType: "汽油",
            transmission: "手自一体",
            displacement: "2.0T/3.0T",
            maxPower: "340马力",
            driveType: "前置后驱/四驱",
            seats: "5座"
          },
          reviews: [
            {
              userName: "孙先生",
              date: "2024-03-20",
              rating: 5,
              title: "完美平衡的行政座驾",
              content: "5系真的是一款完美的车，既有运动感又有舒适性。操控比E级好，舒适性又比A6L强，真的是找到了完美的平衡点。2.0T的动力完全够用，8AT变速箱非常聪明。",
              tags: ["操控好", "舒适性好", "动力强"]
            },
            {
              userName: "韩女士",
              date: "2024-02-28",
              rating: 4,
              title: "商务家用都合适",
              content: "老公买的5系，我偶尔也开。空间很大，后排坐三个人也不挤。外观大气，开出去谈生意也有面子。就是价格有点贵，而且保养费用也不低。",
              tags: ["空间大", "外观大气", "商务首选"]
            }
          ]
        },
        "8": {
          id: 8,
          name: "宝马 X5",
          price: "61.50-80.49",
          priceRange: "厂商指导价",
          mainImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%20X5%20luxury%20SUV%20silver%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%20X5%20luxury%20SUV%20silver%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%20X5%20side%20view%20silver%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%20X5%20rear%20view%20silver%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%20X5%20interior%20luxury%20design%20professional%20car%20photo&image_size=landscape_4_3"
          ],
          tags: ["中大型SUV", "豪华", "运动", "越野"],
          description: "宝马X5是一款中大型豪华SUV，以其出色的操控性能和豪华的内饰著称。搭载2.0T和3.0T发动机，提供强劲的动力输出。X5是宝马SUV家族的旗舰车型，既有公路操控性，又有一定的越野能力。",
          advantages: [
            { icon: "🏎️", title: "公路王者", description: "SUV中的操控标杆，公路性能无与伦比" },
            { icon: "🏔️", title: "越野能力", description: "xDrive智能四驱系统，轻松应对各种路况" },
            { icon: "👨‍👩‍👧‍👦", title: "家用空间", description: "5座/7座可选，后备箱空间超大" },
            { icon: "⚡", title: "强劲动力", description: "3.0T直列六缸，340马力，动力源源不断" }
          ],
          specs: {
            level: "中大型SUV",
            bodyType: "SUV",
            fuelType: "汽油",
            transmission: "手自一体",
            displacement: "2.0T/3.0T",
            maxPower: "340马力",
            driveType: "前置四驱",
            seats: "5座/7座"
          },
          reviews: [
            {
              userName: "何先生",
              date: "2024-03-18",
              rating: 5,
              title: "SUV中的操控王者",
              content: "开过很多SUV，X5的操控真的是最好的。转向精准，底盘扎实，过弯时感觉不像在开一辆这么大的车。3.0T的动力非常充沛，高速超车信心十足。唯一的缺点就是价格有点高。",
              tags: ["操控好", "动力强", "底盘扎实"]
            },
            {
              userName: "许女士",
              date: "2024-02-22",
              rating: 4,
              title: "空间大，家用首选",
              content: "家里人多，换了X5。空间真的很大，7座虽然第三排有点挤，但偶尔用用还是可以的。后备箱空间超大，装婴儿车和行李完全没问题。外观大气，开出去很有面子。",
              tags: ["空间大", "外观大气", "家用首选"]
            }
          ]
        },
        "9": {
          id: 9,
          name: "奥迪 A4L",
          price: "30.68-39.68",
          priceRange: "厂商指导价",
          mainImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A4L%20compact%20luxury%20sedan%20blue%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A4L%20compact%20luxury%20sedan%20blue%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A4L%20side%20view%20blue%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A4L%20rear%20view%20blue%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A4L%20interior%20tech%20design%20professional%20car%20photo&image_size=landscape_4_3"
          ],
          tags: ["中型车", "豪华", "运动", "时尚"],
          description: "奥迪A4L是一款中型豪华轿车，以其时尚的外观和科技感十足的内饰著称。搭载2.0T发动机，提供强劲的动力输出。A4L是年轻人的第一台豪华轿车，性价比高，品质可靠。",
          advantages: [
            { icon: "✨", title: "时尚外观", description: "LED大灯，动态转向灯，颜值在线" },
            { icon: "🎮", title: "科技内饰", description: "虚拟座舱，MMI触控系统，科技感强" },
            { icon: "⚡", title: "动力充沛", description: "2.0T高低功率，双离合变速箱，换挡迅速" },
            { icon: "💰", title: "性价比高", description: "30万起售，终端优惠大，入手门槛低" }
          ],
          specs: {
            level: "中型车",
            bodyType: "三厢车",
            fuelType: "汽油",
            transmission: "双离合",
            displacement: "2.0T",
            maxPower: "252马力",
            driveType: "前置前驱/四驱",
            seats: "5座"
          },
          reviews: [
            {
              userName: "谢先生",
              date: "2024-03-15",
              rating: 5,
              title: "年轻人的第一台豪华车",
              content: "工作三年，攒钱买了A4L，非常满意。外观时尚，蓝色真的很好看。内饰的虚拟座舱特别炫酷，科技感很强。2.0T高功率动力很充沛，双离合变速箱换挡很迅速。",
              tags: ["外观好看", "科技感强", "动力强"]
            },
            {
              userName: "丁女士",
              date: "2024-02-20",
              rating: 4,
              title: "性价比不错的豪华车",
              content: "对比了3系和C级，最后选了A4L，主要是因为性价比高。终端优惠很大，落地价比另外两个便宜不少。动力够用，空间也不错。就是内饰的塑料感有点重，不如C级精致。",
              tags: ["性价比高", "动力够用", "空间不错"]
            }
          ]
        },
        "10": {
          id: 10,
          name: "奥迪 Q5L",
          price: "39.75-48.88",
          priceRange: "厂商指导价",
          mainImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20Q5L%20luxury%20SUV%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20Q5L%20luxury%20SUV%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20Q5L%20side%20view%20white%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20Q5L%20rear%20view%20white%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20Q5L%20interior%20tech%20design%20professional%20car%20photo&image_size=landscape_4_3"
          ],
          tags: ["中型SUV", "豪华", "家用", "越野"],
          description: "奥迪Q5L是一款中型豪华SUV，以其豪华的内饰和出色的越野性能著称。搭载2.0T发动机，提供强劲的动力输出。Q5L是奥迪最畅销的SUV车型之一，深受家庭用户喜爱。",
          advantages: [
            { icon: "🏔️", title: "四驱系统", description: "quattro ultra智能四驱，按需分配动力" },
            { icon: "👨‍👩‍👧‍👦", title: "家用空间", description: "加长轴距，后排空间宽敞，家人乘坐舒适" },
            { icon: "⚡", title: "动力充沛", description: "2.0T高低功率，动力响应积极" },
            { icon: "💰", title: "性价比高", description: "终端优惠大，比GLC和X3便宜不少" }
          ],
          specs: {
            level: "中型SUV",
            bodyType: "SUV",
            fuelType: "汽油",
            transmission: "双离合",
            displacement: "2.0T",
            maxPower: "252马力",
            driveType: "前置四驱",
            seats: "5座"
          },
          reviews: [
            {
              userName: "袁先生",
              date: "2024-03-10",
              rating: 5,
              title: "家用SUV首选",
              content: "对比了GLC、X3和Q5L，最后选了Q5L。主要是因为性价比高，终端优惠很大。空间很大，后排坐三个人也不挤。四驱系统在雨雪天很有用，开起来很稳。",
              tags: ["性价比高", "空间大", "四驱好"]
            },
            {
              userName: "蔡女士",
              date: "2024-02-15",
              rating: 4,
              title: "均衡之选",
              content: "Q5L是一款很均衡的车，没有明显的短板。外观大气，空间够用，动力也不错。就是内饰的设计有点老气，不如GLC精致。但考虑到价格，还是可以接受的。",
              tags: ["外观大气", "动力够用", "性价比高"]
            }
          ]
        },
        "11": {
          id: 11,
          name: "丰田 汉兰达",
          price: "26.88-34.88",
          priceRange: "厂商指导价",
          mainImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Highlander%20family%20SUV%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Highlander%20family%20SUV%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Highlander%20side%20view%20black%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Highlander%20rear%20view%20black%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Highlander%20interior%20comfortable%20design%20professional%20car%20photo&image_size=landscape_4_3"
          ],
          tags: ["中型SUV", "家用", "7座", "可靠"],
          description: "丰田汉兰达是一款中型家用SUV，以其可靠性、舒适性和7座布局著称。搭载2.0T发动机，提供平顺的驾驶体验。汉兰达是7座SUV市场的标杆车型，深受多孩家庭喜爱。",
          advantages: [
            { icon: "👨‍👩‍👧‍👦", title: "7座布局", description: "2+3+2布局，满足多孩家庭出行需求" },
            { icon: "🛡️", title: "品质可靠", description: "丰田TNGA架构，品质有保障，保值率高" },
            { icon: "🛋️", title: "舒适平顺", description: "悬挂调校舒适，乘坐体验一流" },
            { icon: "📦", title: "空间大", description: "第三排空间宽敞，后备箱容积大" }
          ],
          specs: {
            level: "中型SUV",
            bodyType: "SUV",
            fuelType: "汽油",
            transmission: "手自一体",
            displacement: "2.0T",
            maxPower: "220马力",
            driveType: "前置前驱/四驱",
            seats: "7座"
          },
          reviews: [
            {
              userName: "冯先生",
              date: "2024-03-22",
              rating: 5,
              title: "多孩家庭首选",
              content: "家里两个孩子，还有老人，汉兰达真的太适合了。7座布局，第三排虽然不如前两排宽敞，但坐孩子完全没问题。后备箱空间超大，婴儿车、行李都能装下。丰田的品质也让人放心。",
              tags: ["空间大", "7座实用", "品质可靠"]
            },
            {
              userName: "郭女士",
              date: "2024-02-25",
              rating: 4,
              title: "家用神车，就是贵了点",
              content: "汉兰达确实是一款好车，空间大，品质可靠。但价格确实不便宜，而且几乎没有优惠。2.0T的动力只能说够用，急加速的时候有点肉。如果预算够的话还是值得买的。",
              tags: ["空间大", "品质可靠", "价格略高"]
            }
          ]
        },
        "12": {
          id: 12,
          name: "丰田 RAV4",
          price: "17.68-26.38",
          priceRange: "厂商指导价",
          mainImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20RAV4%20compact%20SUV%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
          images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20RAV4%20compact%20SUV%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20RAV4%20side%20view%20white%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20RAV4%20rear%20view%20white%20color%20professional%20car%20photo&image_size=landscape_4_3",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20RAV4%20interior%20practical%20design%20professional%20car%20photo&image_size=landscape_4_3"
          ],
          tags: ["紧凑型SUV", "家用", "越野", "省油"],
          description: "丰田RAV4是一款紧凑型家用SUV，以其可靠性、舒适性和越野性能著称。搭载2.0L、2.5L自然吸气发动机以及混动系统，提供平顺的驾驶体验。RAV4是全球最畅销的SUV车型之一，深受年轻人和家庭用户喜爱。",
          advantages: [
            { icon: "🏔️", title: "越野能力", description: "TNGA-K平台，四驱系统，具备一定越野能力" },
            { icon: "⛽", title: "经济省油", description: "混动版油耗低至4.7L/100km，用车成本低" },
            { icon: "🛡️", title: "品质可靠", description: "丰田品质，故障率低，保值率高" },
            { icon: "💰", title: "性价比高", description: "17万起售，配置丰富，入手门槛低" }
          ],
          specs: {
            level: "紧凑型SUV",
            bodyType: "SUV",
            fuelType: "汽油/混动",
            transmission: "CVT/E-CVT",
            displacement: "2.0L/2.5L",
            maxPower: "178马力",
            driveType: "前置前驱/四驱",
            seats: "5座"
          },
          reviews: [
            {
              userName: "韩先生",
              date: "2024-03-18",
              rating: 5,
              title: "年轻人的第一台SUV",
              content: "工作两年，买了RAV4作为第一台车。外观硬朗，很有越野范儿。混动版油耗真的很低，市区开才5个油左右。空间也不错，后排坐三个人也不挤。丰田的品质让人放心。",
              tags: ["外观好看", "油耗低", "品质可靠"]
            },
            {
              userName: "唐女士",
              date: "2024-02-22",
              rating: 4,
              title: "家用代步好选择",
              content: "RAV4是一款很实用的车，空间够用，油耗低，保养便宜。就是内饰的塑料感有点重，科技感不如竞品。但考虑到价格和可靠性，还是值得购买的。",
              tags: ["油耗低", "空间够用", "价格实惠"]
            }
          ]
        }
      };
      
      this.car = carsData[carId] || null;
      if (this.car) {
        this.car.mainImage = this.car.images[0];
      }
    },
    loadRelatedCars() {
      this.relatedCars = [
        {
          id: 3,
          name: "奥迪 A6L",
          price: "42.79",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audi%20A6L%20executive%20sedan%20black%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3"
        },
        {
          id: 5,
          name: "奔驰 C级",
          price: "32.52",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mercedes%20Benz%20C%20Class%20compact%20luxury%20sedan%20red%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3"
        },
        {
          id: 7,
          name: "宝马 5系",
          price: "43.65",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=BMW%205%20Series%20executive%20sedan%20white%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3"
        },
        {
          id: 4,
          name: "丰田 凯美瑞",
          price: "17.98",
          image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toyota%20Camry%20family%20sedan%20silver%20color%20front%20view%20professional%20car%20photo&image_size=landscape_4_3"
        }
      ];
    },
    selectImage(index: number) {
      this.selectedImageIndex = index;
      if (this.car) {
        this.car.mainImage = this.car.images[index];
      }
    },
    switchTab(index: number) {
      this.activeTab = index;
    },
    goBack() {
      this.$router.go(-1);
    },
    goToDetail(carId: number) {
      this.$router.push(`/admin/carDetail/${carId}`);
    },
    contactDealer() {
      alert("感谢您的咨询！经销商将尽快与您联系。客服热线：400-888-8888");
    },
    compareCar() {
      alert("该车型已加入对比列表！");
    },
    favoriteCar() {
      alert("收藏成功！您可以在个人中心查看收藏的车型。");
    }
  }
});
</script>

<style scoped>
.car-detail {
  width: 100%;
  background: #f5f7fa;
  min-height: 100%;
}

.detail-header {
  background: white;
  padding: 15px 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-back {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  color: #666;
  cursor: pointer;
  transition: color 0.3s;
}

.header-back:hover {
  color: #667eea;
}

.back-icon {
  font-size: 20px;
}

.detail-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.car-gallery {
  background: white;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.main-image {
  width: 100%;
  height: 400px;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 15px;
}

.main-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumb-images {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 5px;
}

.thumb-item {
  width: 100px;
  height: 70px;
  border-radius: 6px;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
  transition: border-color 0.3s;
  flex-shrink: 0;
}

.thumb-item.active {
  border-color: #667eea;
}

.thumb-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.car-info-section {
  background: white;
  border-radius: 10px;
  padding: 25px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.car-title-section {
  margin-bottom: 25px;
}

.car-name-row {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 10px;
}

.car-name {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.car-tags {
  display: flex;
  gap: 8px;
}

.car-tag {
  padding: 4px 12px;
  background: #e8f4fd;
  border-radius: 15px;
  font-size: 12px;
  color: #4a90e2;
}

.car-price-row {
  display: flex;
  align-items: baseline;
  gap: 15px;
}

.car-price {
  font-size: 28px;
  font-weight: 700;
  color: #ff6565;
}

.car-price-range {
  font-size: 14px;
  color: #999;
}

.car-specs-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 20px;
  background: #f9fafc;
  border-radius: 8px;
  margin-bottom: 25px;
}

.spec-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.spec-label {
  font-size: 12px;
  color: #999;
}

.spec-value {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.car-actions {
  display: flex;
  gap: 15px;
}

.action-btn {
  flex: 1;
  padding: 14px 0;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
}

.action-btn.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.action-btn.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
}

.action-btn.secondary {
  background: white;
  color: #667eea;
  border: 1px solid #667eea;
}

.action-btn.secondary:hover {
  background: #f5f7fa;
}

.detail-tabs {
  background: white;
  border-radius: 10px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.tabs-header {
  display: flex;
  border-bottom: 1px solid #eee;
  padding: 0 20px;
}

.tab-item {
  padding: 18px 30px;
  font-size: 16px;
  color: #666;
  cursor: pointer;
  position: relative;
  transition: color 0.3s;
}

.tab-item:hover {
  color: #667eea;
}

.tab-item.active {
  color: #667eea;
  font-weight: 600;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.tabs-content {
  padding: 25px;
}

.tab-panel h3 {
  font-size: 20px;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #667eea;
  display: inline-block;
}

.car-description {
  font-size: 15px;
  color: #666;
  line-height: 1.8;
  margin-bottom: 30px;
}

.advantages-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.advantage-item {
  padding: 20px;
  background: #f9fafc;
  border-radius: 8px;
  text-align: center;
}

.adv-icon {
  font-size: 36px;
  margin-bottom: 10px;
}

.adv-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.adv-desc {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
}

.params-table {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.param-group {
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
}

.group-title {
  padding: 12px 20px;
  background: #f9fafc;
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.group-items {
  padding: 0;
}

.param-row {
  display: flex;
  padding: 12px 20px;
  border-bottom: 1px solid #eee;
}

.param-row:last-child {
  border-bottom: none;
}

.param-label {
  width: 150px;
  font-size: 14px;
  color: #666;
}

.param-value {
  flex: 1;
  font-size: 14px;
  color: #333;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.gallery-item {
  aspect-ratio: 16/10;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s;
}

.gallery-item:hover {
  transform: scale(1.02);
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.review-item {
  padding: 20px;
  background: #f9fafc;
  border-radius: 8px;
}

.review-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
}

.user-avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 600;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 3px;
}

.review-date {
  font-size: 12px;
  color: #999;
}

.review-rating {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rating-stars {
  color: #ffa500;
  font-size: 16px;
}

.rating-score {
  font-size: 14px;
  color: #666;
}

.review-content {
  padding-left: 60px;
}

.review-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
}

.review-text {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
  margin-bottom: 12px;
}

.review-tags {
  display: flex;
  gap: 8px;
}

.review-tag {
  padding: 3px 10px;
  background: white;
  border-radius: 4px;
  font-size: 12px;
  color: #667eea;
}

.related-cars {
  background: white;
  border-radius: 10px;
  padding: 25px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.related-cars h3 {
  font-size: 20px;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #667eea;
  display: inline-block;
}

.related-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.related-card {
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  background: #f9fafc;
}

.related-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.15);
}

.related-image {
  width: 100%;
  height: 120px;
  overflow: hidden;
}

.related-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.related-card:hover .related-image img {
  transform: scale(1.05);
}

.related-info {
  padding: 15px;
}

.related-name {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.related-price {
  font-size: 15px;
  font-weight: 700;
  color: #ff6565;
}

.empty-state {
  text-align: center;
  padding: 100px 20px;
}

.empty-icon {
  font-size: 100px;
  margin-bottom: 20px;
}

.empty-text {
  font-size: 18px;
  color: #999;
  margin-bottom: 20px;
}

.back-btn {
  padding: 12px 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: transform 0.3s;
}

.back-btn:hover {
  transform: translateY(-2px);
}
</style>
