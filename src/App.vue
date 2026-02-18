<script setup>
import AppHeader from "./components/AppHeader.vue"
import AppMenu from "./components/AppMenu.vue"
import AppMessages from "./components/AppMessages.vue"
import BooksList from "./components/BooksList.vue"
import BookForm from "./components/BookForm.vue"
import AppFooter from "./components/AppFooter.vue"
import { onMounted } from "vue"
import {store} from "./stores/index.js"
//import Controller from "./controller/index.js";
onMounted( () => {
  store.fetchData();
});
</script>

<template>
<AppHeader/>
<AppMenu/>

  <AppMessages/>

  <router-view></router-view>

<AppFooter/>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');
</style>
