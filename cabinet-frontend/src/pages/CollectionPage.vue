<template>
  <v-card class="mx-auto" max-width="800">
    <v-card-title> Collection: {{ name }} </v-card-title>
    <v-card-text> 
      <v-text-field v-model="search" label="Search" prepend-inner-icon="mdi-magnify" clearable/>
    </v-card-text>
    <v-card-text>
      <v-card height="144px" @click="show_add_new_item_dialog">
        <v-card-text align="center">
          <v-icon :size="80"> mdi-plus-circle-outline </v-icon>
        </v-card-text>
        <v-card-subtitle align="center"> Add new item </v-card-subtitle>
      </v-card>
      <v-card height="144px" v-for="item of filtered" :key="item.id"> 
        <div class="d-flex flex-no-wrap justify-space-between">
          <div>
            <v-card-title> 
              {{ item.name }}
            </v-card-title>
            <v-card-subtitle> {{ new Date(item.updatedAt).toLocaleString('en-AU') }}</v-card-subtitle>
            <v-card-actions>
              <v-btn :to="`/items/${item.id}`"> View </v-btn>
              <v-btn> Delete </v-btn>
            </v-card-actions>
          </div>
          <v-avatar class="ma-3" rounded="0" size="125" @click="show_photo(item)">
            <v-img :src="`/api/${item.photo}`"/>
          </v-avatar>
        </div>
      </v-card>
    </v-card-text>
    <v-dialog v-model="new_item.show" max-width="600px" >
      <v-card>
        <v-card-title> Add new item </v-card-title>
        <v-card-text>
          <v-text-field v-model="new_item.name" label="Name" prepend-icon="mdi-tag"/>
          <v-file-input v-model="new_item.photo" accept="image/*" label="Photo"/>
        </v-card-text>
        <v-card-actions>
          <v-btn :disabled="new_item.button_disabled" @click="new_item.show = false;"> Close </v-btn>
          <v-btn :disabled="new_item.button_disabled" @click="create_item"> Add new item </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="photo.show" max-width="600px">
      <v-card>
        <v-card-title>
          <div class="d-flex flex-no-=wrap justify-space-between">
            <div>
              {{ photo.name }}
            </div>
            <div>
              <v-icon x-large @click="photo.show = false;"> mdi-close </v-icon>
            </div>
          </div>
        </v-card-title>
        <v-card-text>
          <v-img :src="photo.url"/>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-card>
</template>

<script>
  export default {
    name: 'HomePage',
    data: ()=>({
      id: '',
      name: '',
      items: [],
      search: '',
      photo: {
        show: false,
        name: '',
        url: ''
      },
      new_item:{
        show: false,
        name: '',
        photo: null,
        button_disabled: false,
      }
    }),
    async created(){
      this.id = this.$route.params.collection_id;
      const result = await fetch(`/api/collections/${this.id}`);
      const json = await result.json();
      this.name = json.collection.name;
      this.items.push(...json.collection.CollectionItems);
      this.items.sort((a,b)=>((new Date(a.updatedAt).valueOf())-(new Date(b.updatedAt).valueOf()))).reverse()
    },
    computed: {
      filtered(){
        if (this.search.trim().length == 0) return this.items;
        return this.items.filter(v=>v.name.toLowerCase().includes(this.search.toLowerCase().trim()));
      }
    },
    methods: {
      show_photo(item){
        this.photo.name = item.name;
        this.photo.url = `/api/${item.photo}`;
        this.photo.show = true;
      },
      show_add_new_item_dialog(){
        this.new_item.show = true;
        this.new_item.name = '';
        this.new_item.photo = null;
      },
      async create_item() {
        const form = new FormData();
        form.append('name',this.new_item.name);
        if (this.new_item.photo != null) {
          form.append('photo',this.new_item.photo);
        }
        this.new_item.button_disabled = true;
        const result = await fetch(`/api/collections/${this.id}`,{method: 'POST', body: form});
        const json = await result.json();
        this.items.unshift({...json.item});
        this.new_item.button_disabled = false;
      }
    }
  }
</script>
