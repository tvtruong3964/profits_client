<template>
  <div class="app flex-row align-items-center">
    <!-- <div class="vld-parent">
      <loading
        :active.sync="isLoading"
        :can-cancel="true"
        :on-cancel="onCancel"
      ></loading>
    </div> -->
    <div class="container">
      <b-row class="justify-content-center">
        <b-col md="5">
          <b-card-group>
            <b-card no-body class="p-4">
              <b-card-body>
                <b-form>
                  <h1>Đăng nhập</h1>
                  <p v-show="!dataCheck.isAuthentic" class="text-danger">
                    {{ dataCheck.messageEr }}
                  </p>
                  <!-- <p v-if="$auth.loggedIn">Hello {{ $auth.user.name }}</p>
                  <p v-else>Please sign in</p> -->
                  <p class="text-muted">Sign In to your account</p>
                  <b-input-group class="mb-4">
                    <b-input-group-prepend
                      ><b-input-group-text
                        ><i class="icon-user"></i></b-input-group-text
                    ></b-input-group-prepend>
                    <b-form-input
                      type="text"
                      class="form-control"
                      placeholder="Username"
                      autocomplete="username email"
                      v-model="userForm.username"
                    />
                  </b-input-group>
                  <b-input-group class="mb-4">
                    <b-input-group-prepend
                      ><b-input-group-text
                        ><i class="icon-lock"></i></b-input-group-text
                    ></b-input-group-prepend>
                    <b-form-input
                      type="password"
                      class="form-control"
                      placeholder="Password"
                      autocomplete="current-password"
                      v-model="userForm.password"
                    />
                  </b-input-group>
                  <b-row>
                    <b-col cols="6">
                      <b-button
                        v-on:click="login"
                        variant="primary"
                        class="px-4"
                        >Đăng nhập</b-button
                      >
                    </b-col>
                  </b-row>
                </b-form>
              </b-card-body>
            </b-card>
            <!-- <b-card no-body class="text-white bg-primary py-5 d-md-down-none" style="width:44%">
              <b-card-body class="text-center">
                <div>
                  <h2>Sign up</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                  <b-button variant="primary" class="active mt-3">Register Now!</b-button>
                </div>
              </b-card-body>
            </b-card> -->
          </b-card-group>
        </b-col>
      </b-row>
    </div>
  </div>
</template>

<script>
// // Import component
// import Loading from "vue-loading-overlay";
// // Import stylesheet
// import "vue-loading-overlay/dist/vue-loading.css";

export default {
  layout: "empty",
  auth: false, // for nuxt auth dont check this page
  data() {
    return {
      isLoading: false,
      dataCheck: {
        messageEr: "",
        isAuthentic: false // flag to show error msg
      },
      userForm: {
        username: "admin",
        password: "12345678"
      }
    };
  },
  methods: {
    async login() {
      console.log("***user name: " + this.userForm.username);
      console.log("***pass: " + this.userForm.password);
      this.isLoading = true;
      await this.$auth
        .loginWith("local", {
          data: this.userForm
        })
        .then(object => {
          this.dataCheck.isAuthentic = true;
          this.$router.push("/");
        })
        .catch(error => {
          console.log("***error: " + error.response.status);
          console.log("messageEr: " + this.dataCheck.messageEr);
          this.dataCheck.isAuthentic = false;
          if (error.response.status == 401) {
            this.dataCheck.messageEr = "*Tài khoản hoặc mật khẩu không đúng";
          } else {
            try {
              // debugger
              this.dataCheck.messageEr = error.response.data.message;
            } catch (error) {
              // debugger
              this.dataCheck.messageEr = "*Có lỗi!, Vui lòng thử lại";
            }
          }
        });
    }
  }
};
</script>
