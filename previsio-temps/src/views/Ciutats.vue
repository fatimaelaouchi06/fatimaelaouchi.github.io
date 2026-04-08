<script setup>
    import { RouterLink } from 'vue-router';
</script>

<template>
   <div class="body">
    <h1 class="titol">PREVISIÓ METEROLÒGICA</h1>
    <h2>El temps de quin municipi vols veure?</h2>
        <div class="municipis">
            <div class="municipi girona">
                <RouterLink to="/ciutat/17079" class="city">Girona</RouterLink>
            </div>

            <div class="municipi castello">
                <RouterLink to="/ciutat/17047" class="city">Castelló d'Empúries</RouterLink>
            </div>

            <div class="municipi roses">
                <RouterLink to="/ciutat/17152" class="city">Roses</RouterLink>
            </div>
        </div>
  </div>
</template>

<style scoped>
    .body {
        background-color: rgba(104, 142, 157, 0.563);
        min-height: 95vh;          
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 20px 0;
    }

    h1 {
        font-weight: bold;
        font-size: 45px;
        text-align: center;
        margin: 0;
    }

    h2 {
        font-size: 25px;
        font-weight: 400;
        text-align: center;
        margin: 10px 0 30px 0;
    }

    .municipis {
        display: flex;
        flex-direction: column;
        gap: 20px;
        align-items: center;
        width: 100%;
    }

    .municipi {
        width: 600px;
        height: 200px;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 16px;
        background-size: cover;
        background-position: center;
        position: relative;
        transition:cubic-bezier(0.175, 0.885, 0.32, 1.275);
        overflow: hidden;
        box-shadow: 0 4px 15px rgba(0,0,0,0.15);
        cursor: pointer;
    }

    .municipi::before {
        content: "";
        position: absolute;
        inset: 0;
        background: rgba(0,0,0,0.35);
    }

    .municipi:hover {
        transform: scale(1.05);
        filter: brightness(1.1);
    }

    .city {
        position: relative;
        color: aliceblue;
        text-decoration: none;
        font-size: 24px;
        font-weight: bold
    }

    .girona {
        background-image: url("/imatges/girona.jpg");
    }

    .castello {
        background-image: url("/imatges/castello.jpg");
    }

    .roses {
        background-image: url("/imatges/roses.jpg");
    }

    @media (max-width: 600px) {
        h1 {
            font-size: 35px;
        }

        h2 {
            font-size: 20px;
        }

        .municipis {
            flex-direction: column;
            gap: 15px;
        }
    }
</style>