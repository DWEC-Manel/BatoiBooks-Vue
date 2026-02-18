<script setup>
import {store} from "../stores/index.js";
import {computed} from "vue";
import BookItem from "./BookItem.vue"

const books = computed(()=>store.state.carrito)
const totalBooks = computed(()=>books.value.length)
</script>

<template>
<p>Total Libros :{{totalBooks}}</p>

<div id="list">
    <BookItem
    v-for="book in books"
    :key="book.id"
    :book="book"
    />
</div>
</template>