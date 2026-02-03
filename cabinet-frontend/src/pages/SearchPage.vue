<template>
  <v-card class="mx-auto" max-width="800">
    <v-card-title> Search all collections </v-card-title>
    <v-card-text>
      <v-text-field v-model="search"/>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    name: 'HomePage',
    data: ()=>({
      search: '',
      results: [],
    }),
    methods: {
      search(){}, // debounce this shit
    }
  }
</script>
