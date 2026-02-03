<template>
  <v-card class="mx-auto" max-width="1000">
    <v-card-title> Collections </v-card-title>
    <v-row>
      <v-col :cols="$vuetify.display.mobile ? 12 : 4">
        <v-card height="144px" @click="open_new_collection_dialog">
          <v-card-text align="center">
            <v-icon :size="80"> mdi-plus-circle-outline </v-icon>
          </v-card-text>
          <v-card-subtitle align="center"> Create new collection </v-card-subtitle>
        </v-card>
      </v-col>
      
        <template v-for="collection of collections" :key="collection.id" >
          <v-col :cols="$vuetify.display.mobile ? 12 : 4">
            <v-card height="144px" :to="`/collections/${collection.id}`">
              <v-card-title> {{ collection.name }} </v-card-title>
              <v-card-subtitle> {{ new Date(collection.createdAt).toLocaleString('en-AU') }} </v-card-subtitle>
            </v-card>
          </v-col>
        </template>
    </v-row>
    <v-dialog v-model="show_new_collection_dialog" max-width="600px" >
      <v-card>
        <v-card-title> Create new collection </v-card-title>
        <v-card-text>
          <v-text-field v-model="name" label="Collection name"/>
        </v-card-text>
        <v-card-actions>
        <v-btn @click="create_new_collection"> Create </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-card>
</template>

<script>
  export default {
    name: 'HomePage',
    data: ()=>({
      collections: [],
      show_new_collection_dialog: false,
      name: '',
    }),
    async created(){
      const result = await fetch('/api/collections');
      const json = await result.json();
      this.collections.push(...json.collections);
    },
    methods: {
      open_new_collection_dialog() {
        this.name = '';
        this.show_new_collection_dialog = true;
      },
      async create_new_collection() {
        const result = await fetch('/api/collections',{method: 'POST', headers: {'Content-Type': 'application/json'},body: JSON.stringify({name: this.name})});
        const json = await result.json();
        this.$router.push(`/collections/${json.collection.id}`);
      }
    }
  }
</script>
