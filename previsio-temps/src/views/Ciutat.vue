<script setup>
  import TempsCiutat from '@/components/TempsCiutat.vue'; 

  const props = defineProps({
    codi: {
      type: String,
      required: true
    }
  });
</script>

<template>
  <div class="body">
    <h1 class="h1">TEMPS</h1>
    <TempsCiutat :codi="codi" />
  </div>
</template>


<style scoped>
  .body {
    background-color: rgba(104, 142, 157, 0.563);
    min-height: 95vh;  
    padding: 20px 0;
  }
  
  .h1 {
    text-align: center;
    font-size: 3.5rem;
    font-weight: 700;
    color: #ffffff;
    text-shadow: 2px 4px 8px rgba(0, 0, 0, 2);
}
</style>