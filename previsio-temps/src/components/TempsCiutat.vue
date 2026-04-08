<script setup>
   import { ref, onMounted } from 'vue';
   import PrevisioDia from './PrevisioDia.vue';
   import axios from 'axios';
   
   const props = defineProps({
      codi: {
         type: String,
         required: true
      }
   });

   const dies = ref([]);
   const apiKey = import.meta.env.VITE_AEMET_API_KEY;

   async function obtenirPrevisio () {
      try {
         const res = await axios.get(
            `https://opendata.aemet.es/opendata/api/prediccion/especifica/municipio/diaria/${props.codi}/?api_key=${apiKey}`
         );

         if (res.data.datos) {
            await obtenirDades(res.data.datos);
         }
      } catch (error) {
         console.error("Error a carregarPrevisio:", error);
      }
   }

   async function obtenirDades (urlDades) {
      try {
         const res = await axios.get(urlDades);
         const dades = res.data;

         const diesAPI = dades[0].prediccion.dia;

         dies.value = [];
      
         for (let i = 0; i < 5; i++) {
            const dia = diesAPI[i];
            const maxima = dia.temperatura.maxima;
            const minima = dia.temperatura.minima;
            const dataObj = new Date(dia.fecha);
            const dataFormatada = dataObj.toLocaleDateString({
               day: "numeric", 
               month: "long", 
               year: "numeric" 
            });

            dies.value.push({
               data: dataFormatada,
               max: maxima,
               min: minima,
               tempMitjana: Math.round((maxima + minima) / 2),
               estat: dia.estadoCielo[0].descripcion,
               humitat: dia.humedadRelativa.maxima,
               imatge: obtenirImatge(dia.estadoCielo[0].descripcion)
            });
         }
      } catch (error) {
         console.error("Error carregant dades:", error);
      }
   }

   function obtenirImatge(descripcio) {
      const estat = descripcio.toLowerCase();

      if (estat.includes("lluvia"))
         return "/imatges/09d.png";

      else if (estat.includes("nuboso"))
         return "/imatges/04d.png";

      else if (estat.includes("soleado"))
         return "/imatges/01d.png";

      else if (estat.includes("despejado"))
         return "/imatges/01d.png";

      else if (estat.includes("nieve"))
         return "/imatges/13.png";

      return "/imatges/50d.png";
   }

   onMounted(() => {
      obtenirPrevisio();
   });
</script>

<template>
   <div>
      <div id="quadres">
         <PrevisioDia
            v-for="(dia, index) in dies"
            :key="index"
            :dia="dia"
         />
         <button @click="obtenirPrevisio">ACTUALITZAR</button>
      </div>
   </div>
</template>

<style scoped>
   #quadres {
      display: flex;
      flex-direction: column;
      align-content: center;
      justify-content: space-evenly;
      flex-wrap: wrap;
      gap: 20px;
   }

   button {
      padding: 10px 20px;
      font-size: 16px;
      cursor: pointer;
      background: linear-gradient(-45deg, #033d66 0%, #1280d9 100%);
      color: white;
      border-radius: 10px;
      margin-top: 20px;
   }

   @media (min-width: 800px) {
      #quadres {
         flex-direction: row;
   }}
</style>