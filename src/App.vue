<template>
  <div class="tab">
    <div class="tab-head">
      <div
        class="tab-head-item"
        :class="{ 'is-active': active === 'component' }"
        @click="active = 'component'"
      >
        vue-component
      </div>
      <div
        class="tab-head-item"
        :class="{ 'is-active': active === 'img' }"
        @click="active = 'img'"
      >
        img
      </div>
    </div>
    <div class="tab-body">
      <div class="svg-list" v-show="active === 'component'">
        <div class="svg-item" v-for="(item, key) in svgImgs" :key="key">
          <component class="svg-item-icon" :is="svgComs[key]"></component>
          <p class="svg-item-name">{{ svgComs[key].name }}</p>
        </div>
      </div>
      <div class="svg-list" v-show="active === 'img'">
        <div
          class="svg-item svg-item-img"
          v-for="(item, key) in svgImgs"
          :key="key"
        >
          <img class="svg-item-icon" :src="item" alt="" />
          <p class="svg-item-name">{{ svgComs[key].name }}</p>
        </div>
      </div>
    </div>
  </div>
  <svgComs.IconDefs></svgComs.IconDefs>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import * as svgComs from './components'
import * as svgImgs from '../svg/done'
const active = ref('component')
console.log(svgComs,svgImgs)
</script>

<style>
.tab-head {
  font: 32px;
  display: flex;
}
.tab-head-item {
  padding: 5px 10px;
  cursor: pointer;
}
.tab-head-item.is-active {
  color: blue;
}
.svg-list {
  padding: 48px;
  display: grid;
  grid-template: repeat(auto-fill, 110px) / repeat(auto-fill, 100px);
  gap: 30px;
}
.svg-item {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #ddd;
}
.svg-item-icon {
  width: 80px;
  height: 80px;
  color: #666;
  user-select: none;
}
.svg-item-name {
  height: 20px;
  line-height: 20px;
  margin: 0;
  overflow: hidden;
}
</style>
