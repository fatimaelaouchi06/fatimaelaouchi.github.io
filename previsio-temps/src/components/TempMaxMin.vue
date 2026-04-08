<script setup>
  defineProps({
    max: Number,
    min: Number
  })
</script>

<template>
  <div class="temp">
    <span class="max">{{ max }}º</span>
    <span class="min">{{ min }}º</span>
  </div>
</template>

<style scoped>
  .temp {
    text-shadow: none; 
    font-weight: bold;
    text-align: center;
  }

  .max {
    margin-right: 10px;
    color: red;
  }

  .min {
    color: blue;
  }
</style>
