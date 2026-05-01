<template>
  <div class="menu">
    <ul v-for="menu in menus" :key="menu.key" :class="menu.name">
      <li
        v-for="item in menu.items"
        :class="item.isActive?'active':''"
        :key="item.cnName"
        :style="item.isDisabled?{color:'#999',cursor:'auto'}:''"
        @click="goPage(item,item.routerName)"
        @mousemove="changeActive(item.cnName)"
        @mouseout="changeActiveLeave(item.cnName)"
      >
        <i :class="item.icon"></i>
        {{item.cnName}}
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
export default Vue.extend({
  name: "Menu",
  data() {
    return {
      menus: [
        {
          name: "menu_index",
          key: "index",
          items: [
            {
              cnName: "首页",
              icon: "ydc-icon ydc-icon-home fl",
              isActive: true,
              isCur: true,
              isDisabled: false,
              routerName: "/admin/home"
            }
          ]
        },
        {
          name: "meun_manage",
          key: "car",
          items: [
            {
              cnName: "选车",
              icon: "ydc-icon ydc-icon-file fl",
              isActive: false,
              isDisabled: false,
              routerName: "/admin/carSelect",
              isDropdown: true
            }
          ]
        },
        {
          name: "meun_manage",
          key: "secondhand",
          items: [
            {
              cnName: "二手车",
              icon: "ydc-icon ydc-icon-record fl",
              isActive: false,
              isDisabled: false,
              routerName: "/admin/secondhand"
            }
          ]
        },
        {
          name: "meun_manage",
          key: "rental",
          items: [
            {
              cnName: "租车",
              icon: "ydc-icon ydc-icon-customer fl",
              isActive: false,
              isDisabled: false,
              routerName: "/admin/rental"
            }
          ]
        },
        {
          name: "meun_manage",
          key: "setting",
          items: [
            {
              cnName: "设置",
              icon: "ydc-icon ydc-icon-set fl",
              isActive: false,
              isDisabled: true
            },
            {
              cnName: "账号信息",
              icon: "",
              isActive: false,
              isDisabled: false,
              routerName: "/admin/accountinfo"
            },
            {
              cnName: "账号状态",
              icon: "",
              isActive: false,
              isDisabled: false,
              routerName: "/admin/accountstatus"
            }
          ]
        },
        {
          name: "meun_manage",
          key: "kefu",
          items: [
            {
              cnName: "客服",
              icon: "ydc-icon ydc-icon-customer fl",
              isActive: false,
              isDisabled: true
            },
            {
              cnName: "在线客服",
              icon: "",
              isActive: false,
              isDisabled: false,
              routerName: "/helper/index"
            }
          ]
        }
      ]
    };
  },
  methods: {
    changeActive(name) {
      for (let index = 0; index < this.menus.length; index++) {
        const menu = this.menus[index];
        for (let j = 0; j < menu.items.length; j++) {
          const item = menu.items[j];

          if (item.cnName == name) {
            if (item.isDisabled) {
              break;
              break;
            }
            item.isActive = true;
          } else {
            if (!item.isCur) {
              item.isActive = false;
            }
          }
        }
      }
    },
    removeCur() {
      for (let index = 0; index < this.menus.length; index++) {
        const menu = this.menus[index];
        for (let j = 0; j < menu.items.length; j++) {
          const item = menu.items[j];
          item.isCur = false;
        }
      }
    },
    changeActiveLeave() {
      for (let index = 0; index < this.menus.length; index++) {
        const menu = this.menus[index];
        for (let j = 0; j < menu.items.length; j++) {
          const item = menu.items[j];
          if (!item.isCur) {
            item.isActive = false;
          }
        }
      }
    },
    goPage(menuItem, routerName) {
      console.log("this.$router===>", this.$router);

      if (menuItem.isDisabled) {
        return;
      }
      if (`/helper/index`==routerName) {
        this.$root_router.push(`/helper/index`);
      } else {
        this.removeCur();
        menuItem.isCur = true;
        this.$router.push(routerName);
      }
    }
  }
});
</script>

<style scope>
.menu {
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  width: 100%;
  height: 100%;
  text-align: center;
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  padding-top: 20px;
  border-radius: 8px;
}

.menu_index {
  border-top: 0px !important;
}

.menu ul {
  padding: 10px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin: 0 10px;
}

.menu li {
  list-style: none;
  height: 45px;
  line-height: 45px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 15px;
  margin: 5px 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 8px;
  position: relative;
}

.menu li:hover {
  background: rgba(102, 126, 234, 0.2);
  color: white;
}

.menu li:hover::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 0 3px 3px 0;
}

.menu li:not(.active):hover {
  padding-left: 20px;
}

.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  position: relative;
  overflow: hidden;
}

.active::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 25px;
  background: white;
  border-radius: 0 4px 4px 0;
}

.active::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
</style>
