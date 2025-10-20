<template>
  <AppHeaderDropdown right no-caret>
    <template slot="header">
      <img
        src="img/logo_achau.png"
        class="img-avatar"
        alt="admin@bootstrapmaster.com"
      />
    </template>
    <template slot="dropdown">
      <b-dropdown-header tag="div" class="text-center"
        ><strong v-if="$auth.loggedIn">{{
          $auth.user.data.name
        }}</strong></b-dropdown-header
      >
      <b-dropdown-item @click="logout"
        ><i class="fa fa-lock" /> Logout</b-dropdown-item
      >
    </template>
  </AppHeaderDropdown>
</template>

<script>
import { HeaderDropdown as AppHeaderDropdown } from "@coreui/vue";
export default {
  name: "DefaultHeaderDropdownAccnt",
  components: {
    AppHeaderDropdown
  },
  data: () => {
    return { itemsCount: 42 };
  },
  methods: {
    logout() {
      console.log("***logout is click");
      this.$auth.logout();
    }
  }
};
</script>
