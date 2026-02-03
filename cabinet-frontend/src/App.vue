<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" temporary>
      <v-list nav>
        <v-list-item title="Cabinet organiser" subtitle="Cabinets"/>
        <v-divider/>
        <v-list-item title="Home" prepend-icon="mdi-home" to="/"/>
        <v-list-item title="Search" prepend-icon="mdi-magnify" to="/search"/>
      </v-list>
    </v-navigation-drawer>
    <v-main>
      <v-app-bar>
        <template v-slot:prepend>
          <v-app-bar-nav-icon @click="drawer=true;"/>
        </template>
        <v-app-bar-title> Cabinet </v-app-bar-title>
        
      </v-app-bar>
      <router-view/>
    </v-main>
  </v-app>
</template>

<script>
  export default {
    data:()=>({
      drawer:false
    }),
  }
</script>
