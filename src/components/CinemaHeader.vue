<style scoped>
.welcome {
    padding-top: 2rem;
}
</style>
<template>
<header class="cinema-header">
    <div class="container cinema-header__inner">
        <RouterLink to="/" class="cinema-header__title">{{ props.name }}</RouterLink>

        <nav>
            <ul class="nav">
                <li><RouterLink to="/">Home</RouterLink></li>
                <li><RouterLink to="/cinema/1">Accès au cinéma </RouterLink></li>
                <li><RouterLink to="/panier">Panier </RouterLink></li>
                <li><a href="">lien 3</a></li>
            </ul>
        </nav>
    </div>
</header>


<div class="container welcome">
    <h1>
        Bienvenue sur le site de {{ props.CinemaName }}!
    </h1>
</div>

</template>
<script setup>
const props = defineProps({
  name: String,
  CinemaName: String
})
</script>
