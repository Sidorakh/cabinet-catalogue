<template>
  <v-card class="mx-auto" max-width="800">
    <v-card-title> {{ name }} </v-card-title>
    <v-card-subtitle> {{  new Date(created_at).toLocaleString('en-AU') }} in <router-link :to="`/collections/${collection_id}`"> {{collection_name}} </router-link></v-card-subtitle>
    <v-card-text>
      <v-img :src="`/api/${photo}`"/>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    name: 'ItemPage',
    data: ()=>({
      id: '',
      name: '',
      collection_id: '',
      collection_name: 'unknown collection',
      photo: null,
      created_at: null,
      updated_at: null,
    }),
    async created(){
      this.id = this.$route.params.item_id
      const result = await fetch(`/api/items/${this.id}`);
      const json = await result.json();
      this.name = json.item.name;
      this.photo = json.item.photo;
      this.collection_id = json.item.CollectionId;
      this.created_at = json.item.createdAt;
      this.updated_at = json.item.updatedAt;

      // get collection
      const collection_result = await fetch(`/api/collections/${this.collection_id}`);
      const collection_json = await collection_result.json();
      this.collection_name = collection_json.collection.name;
    },
  }
</script>
