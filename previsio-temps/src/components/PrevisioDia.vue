<script setup>
  import TempMaxMin from './TempMaxMin.vue';

  const props = defineProps({
    dia: {
      type: Object,
      required: true
    }
})
</script>

<template>
  <div class="temps">
    <div class="ubicacio">{{ dia.data }}</div>
    <div class="unitats">{{ dia.tempMitjana }} ºC</div>
    <TempMaxMin class="temperatura" :max="dia.max" :min="dia.min" />
    <div class="humitat">Humitat: {{ dia.humitat }}%</div>
    <img :src="dia.imatge" />
  </div>
</template>

<style scoped>
  .temps {
    color: white;
    width: 200px;
    border: 2px solid white;
    border-radius: 20px;
    padding: 20px;
    background: linear-gradient(-45deg, #01063f 0%, #216aa6 26%, #a9ac6a 45%, #2968b5 77%, #0c295b 100%);
    text-shadow: 2px 2px 3px black;
    position: relative;
    transform-style: preserve-3d;
    transition: transform 0.6s;
    text-align: center;
  }

  .ubicacio { 
    font-size: 25px; 
  }

  .temperatura { 
    font-size: 30px; 
  }

  .unitats { 
    font-size: 60px; 
  }
  
  @media (max-width: 600px) {
    h1 {
      font-size: 35px;
    }

    .temps {
      width: 170px;
      padding: 10px;
    }

    .ubicacio {
      font-size: 18px;
    }

    .temperatura {
      font-size: 22px;
    }

    .unitats {
      font-size: 45px;
  }}
</style>
