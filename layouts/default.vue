<template>
  <div class="app">
    <AppHeader fixed>
      <SidebarToggler class="d-lg-none" display="md" mobile />
      <b-link class="navbar-brand" to="#">
        <img
          class="navbar-brand-full"
          src="img/logo_achau.png"
          width="89"
          height="25"
          alt="A Chau Logo"
        />
        <img
          class="navbar-brand-minimized"
          src="img/brand/sygnet.svg"
          width="30"
          height="30"
          alt="CoreUI Logo"
        />
      </b-link>
      <SidebarToggler class="d-md-down-none" display="lg" />

      <b-navbar-nav class="ml-auto">
      </b-navbar-nav>
     
      <!--<AsideToggler class="d-lg-none" mobile />-->
    </AppHeader>
    <div class="app-body">
      <AppSidebar fixed>
        <SidebarHeader />
        <SidebarForm />
        <SidebarNav
          :navItems="navItems"
          :aria-current="indexRow"
          :v-on="onClickSide()"
        ></SidebarNav>
        <SidebarFooter />
        <SidebarMinimizer />
      </AppSidebar>
      <main class="main">
   <!--     <Breadcrumb :list="list" /> -->
        <div class="container-fluid">
          <router-view></router-view>
        </div>
      </main>
      <AppAside fixed>
        <!--aside-->
        <DefaultAside />
      </AppAside>
    </div>
  </div>
</template>

<style>
.sidebar {
  background-color: #3c4b64;
}
.nav-item {
  font-size: 0.85rem;
}
</style>

<script>
import nav from "@/_nav";
import {
  Header as AppHeader,
  SidebarToggler,
  Sidebar as AppSidebar,
  SidebarFooter,
  SidebarForm,
  SidebarHeader,
  SidebarMinimizer,
  SidebarNav,
  Aside as AppAside,
  AsideToggler,
  Footer as TheFooter,
  Breadcrumb
} from "@coreui/vue";
import DefaultAside from "./DefaultAside";
import DefaultHeaderDropdownAccnt from "./DefaultHeaderDropdownAccnt";

export default {
  name: "full",
  components: {
    AsideToggler,
    AppHeader,
    AppSidebar,
    AppAside,
    TheFooter,
    Breadcrumb,
    DefaultAside,
    DefaultHeaderDropdownAccnt,
    SidebarForm,
    SidebarFooter,
    SidebarToggler,
    SidebarHeader,
    SidebarNav,
    SidebarMinimizer
  },
  data() {
    return {
      //  nav: nav.items_achau
      indexRow: 0,
      navItems: []
    };
  },
  mounted() {
    //this.navItems.push(nav.items_achau[1]);
    // this.navItems.push(nav.items_achau[2]);
    if (this.$auth.loggedIn) {
      this.navItems.push(nav.items_achau[1]);
      nav.items_achau[2].name = this.$auth.user.data.name;
      this.navItems.push(nav.items_achau[2]);
      this.navItems.push(nav.items_achau[3]);
      this.navItems.push(nav.items_achau[4]);
      
      if (this.$auth.user.data.userRole.so_luong_du_tru == 1) {
        this.navItems.push(nav.items_achau[5]);
      }
      if (this.$auth.user.data.userRole.chinh_sua_cong_thuc == 1) {
        this.navItems.push(nav.items_achau[6]);
      }
      if (this.$auth.user.data.userRole.nhap_thong_so == 1) {
        this.navItems.push(nav.items_achau[7]);
      }
      if (this.$auth.user.data.userRole.tinh_gia_loi_nhuan == 1) {
        this.navItems.push(nav.items_achau[8]);
      }
      if (this.$auth.user.data.userRole.tra_cuu_san_pham == 1) {
        this.navItems.push(nav.items_achau[9]);
      }
      if (this.$auth.user.data.userRole.import_excel == 1) {
        this.navItems.push(nav.items_achau[10]);
      }
      if (this.$auth.user.data.userRole.cai_dat_thong_so == 1) {
        this.navItems.push(nav.items_achau[11]);
      }

      if (
        this.$auth.user.data.userRole.dang_ky_tai_khoan == 1 ||
        this.$auth.user.data.userRole.cai_dat_quyen == 1 ||
        this.$auth.user.data.userRole.cai_dat_quyen == 1
      ) {
        this.navItems.push(nav.items_achau[12]);
      }
      if (this.$auth.user.data.userRole.dang_ky_tai_khoan == 1) {
        this.navItems.push(nav.items_achau[13]);
      }
      if (this.$auth.user.data.userRole.cai_dat_quyen == 1) {
        this.navItems.push(nav.items_achau[14]);
      }
      if (this.$auth.user.data.userRole.tra_cuu_lich_su == 1) {
        this.navItems.push(nav.items_achau[15]);
      }
      this.navItems.push(nav.items_achau[16]);
      this.navItems.push(nav.items_achau[17]);
    } else {
      console.log("***Not yet login");
    }
  },
  methods: {
    onClickSide() {
      if(this.$route.path == "/logout-click") {
        // console.log("***Logout Click");
         this.$auth.logout();
      }
    //  console.log("***Click: " + this.$route.path);
     // this.navItems[3].variant = "FFF"
     // debugger;
    }
  },
  created() {
  //console.log('***route', this.$router.params);
},

watch: {
  data_Array(newValue) {
    this.$store.commit("setDataArray", newValue);
  }
},

  computed: {
    name() {
      return this.$route.name;
      
    },
    indexSelect() {
      return this.$route.index;
    },
    list() {
      return this.$route.matched.filter(
        route => route.name || route.meta.label
      );
    }
  }
};
</script>
