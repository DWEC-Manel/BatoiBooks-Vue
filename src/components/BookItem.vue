<script setup>
import { useRouter } from 'vue-router';
import * as s from '../stores/index.js';

const router = useRouter();

defineProps({
    book:{
        type: Object,
        required: true,
    }
});
/*const bookClass = computed(()=>{

})*/

// renderBookSaleDate
addCarrito(book);{
    localStorage.setItem('book',JSON.stringify(book));
    router.push('/cart-books')
}
</script>

<template>
<div class="card h-100">
<img :src="book.photo" :alt="`Libro: ${book.id}`">
                <div>
                    <h3>{{book.moduleCode}}({{book.id}})</h3>
                    <h4>{{book.publisher}}</h4>
                    <p>{{book.pages}}</p>
                    <p>{{book.status}}</p>
                    <p>{{book.soldDate}}</p> 
                    <p>{{book.comments}}</p>
                    <h4>{{book.price}}</h4>
                </div>
                <div>
                    <button @click="addCarrito(book)" class="add-btn"><span class="material-icons">add_shopping_cart</span></button>
                    <button @click="router.push('/edit-book/'+book.id)"><span class="material-icons">edit</span></button>
                    <button @click="s.store.deleteBook(book.id)" class="delete-btn"><span class="material-icons">delete</span></button>
                </div>
</div>
</template>