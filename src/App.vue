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
        <div class="svg-item" v-for="(item, index) in svgComs" :key="index">
          <component class="svg-item-icon" :is="item"></component>
          <p class="svg-item-name">{{ item.name }}</p>
        </div>
      </div>
      <div class="svg-list" v-show="active === 'img'">
        <div
          class="svg-item svg-item-img"
          v-for="(item, index) in svgImgs"
          :key="index"
        >
          <img class="svg-item-icon" :src="item" alt="" />
          <p class="svg-item-name">{{svgComs[index].name}}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import * as svgComs from './svgcomponents'
import * as svgImgs from './svgcomponents/svgImg'
const active = ref('component')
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
  padding: 50px;
  display: grid;
  grid-template: repeat(auto-fill, 110px) / repeat(auto-fill, 100px);
  gap: 30px;
}
.svg-item {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.svg-item-img {
  background: #ccc;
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
