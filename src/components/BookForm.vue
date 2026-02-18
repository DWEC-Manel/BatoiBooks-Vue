<script setup>
import { store } from "../stores/index.js";
import { computed, onMounted, ref } from "vue";
import {addDBItem,getDBItem,changeDBItem} from "../services/api.js"
import { useRouter } from "vue-router";
import * as s from "../stores/index.js"
import * as yup from 'yup';
import {useForm,useField} from 'vee-validate';

const schema = yup.object({
  moduleCode: yup.number().required(),
  publisher: yup.string().required(),
  price: yup.number().required().min(0),
  pages: yup.number().required().min(1).integer(),
  status: yup.string().required(),
  comments: yup.string(),
});

const { handleSubmit, resetForm, errors, setValues } = useForm({
  validationSchema: schema,
});

const { value: id} = useField('id');
const { value: moduleCode} = useField('moduleCode');
const { value: publisher} = useField('publisher');
const { value: price} = useField('price');
const { value: pages} = useField('pages');
const { value: status} = useField('status');
const { value: comments} = useField('comments');


const router = useRouter();

const props = defineProps({
  bookId: {
    type: String,
    required: false,
  },
});

// const book = ref({});

const modules = computed(() => store.state.modules);

const titulo = computed(() => {
  if (props.bookId) {
    return "Editar ";
  }
  return "Añadir ";
});

onMounted(async() => {
  if(props.bookId){
    const response = await getDBItem(props.bookId);
    setValues({
      id: response.data.id,
      moduleCode: response.data.moduleCode,
      publisher: response.data.publisher,
      price: response.data.price,
      pages: response.data.pages,
      status: response.data.status,
      comments: response.data.comments,
  });
  }  
})

const onSubmit = handleSubmit(async (values) =>{
  try{
    if(props.bookId){
      await store.editBook({
        id:values.id,
      moduleCode : values.moduleCode,
      publisher:values.publisher,
      price:values.price,
      pages:values.pages,
      status:values.status,
      comments:values.comments,
      })
    }else{
      await store.addBook({
      moduleCode : values.moduleCode,
      publisher:values.publisher,
      price:values.price,
      pages:values.pages,
      status:values.status,
      comments:values.comments,
      })
    }

    router.push("/")
  }catch(e){
    throw(e)
  }
})
</script>

<template>
    <div id="form">
      <h3>{{ titulo }} libro</h3>
      <form id="bookForm" novalidate @submit.prevent="onSubmit">
        <div v-if="bookId">
          <div id="idBook" class="isHidden">
            <input v-model="id" type="text" id="bookId" disabled />
          </div>
        </div>
        <div id="moduleCode">
          <label for="modulo">Módulo:</label>
          <select
          v-model="moduleCode"
            id="module"
            name="module"
            placeholder="-Seleciona un módulo-"
            required
          >
            <option value="" disabled selected>Seleccione un módulo</option>
            <option
              v-for="module in modules"
              :key="module.id"
              :value="module.code"
            >
              {{ module.cliteral }}
            </option>
          </select>
          <span class="error">{{errors.moduleCode}}</span>
        </div>
        <div id="publisher">
          <label for="editorial">Editorial:</label>
          <input v-model="publisher" type="text" id="editorial" name="editorial" required />
          <span class="error">{{errors.publisher}}</span>
        </div>
        <div id="price">
          <label for="precio">Precio:</label>
          <input v-model="price"
            type="number"
            id="precio"
            name="precio"
            required
            min="0"
            step="0.01"
          />
          <span class="error">{{errors.price}}</span>
        </div>
        <div id="pages">
          <label for="paginas">Páginas:</label>
          <input v-model="pages" type="number" id="paginas" name="paginas" required min="1" />
          <span class="error">{{errors.pages}}</span>
        </div>
        <div id="state">
          <span>Estado:</span><br>
          <input v-model="status" type="radio" name="status" value="new" required /> New<br />
          <input v-model="status" type="radio" name="status" value="good" required /> Good<br />
          <input v-model="status" type="radio" name="status" value="bad" required /> Bad<br />
          <input v-model="status" type="radio" name="status" value="digital" required />
          Digital<br />
          <span class="error">{{errors.status}}</span>
        </div>
        <div id="comment">
          <label for="comentario">Comentario:</label>
          <textarea
          v-model="comments"
            id="comentario"
            name="comentario"
            rows="6"
            cols="50"
          ></textarea>
        </div>
        <div id="addBtn">
          <button type="submit">{{titulo}}</button>
        </div>
        <div id="resetBtn">
          <button id="resetBtn">Reset</button>
        </div>
      </form>
    </div>
    <br /><br />
    <div id="about">
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
    </div>
</template>