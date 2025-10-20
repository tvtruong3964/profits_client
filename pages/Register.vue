<template>
  <div class="app flex-row align-items-center">
    <div class="container">
      <b-row class="justify-content-center">
        <b-col md="6" sm="8">
          <b-card no-body class="mx-4">
            <b-card-body class="p-4">
              <b-form>
                <h1>Register</h1>
                <p v-show="!dataCheck.isCorrect" class="text-danger">
                  {{ dataCheck.messageEr }}
                </p>
                <p class="text-muted">Create your account</p>
                <b-input-group class="mb-3">
                  <b-input-group-prepend>
                    <b-input-group-text
                      ><i class="icon-user"></i
                    ></b-input-group-text>
                  </b-input-group-prepend>
                  <b-form-input
                    type="text"
                    class="form-control"
                    placeholder="Username"
                    autocomplete="username"
                    v-model="userForm.username"
                  />
                </b-input-group>

                <b-input-group class="mb-3">
                  <b-input-group-prepend>
                    <b-input-group-text>@</b-input-group-text>
                  </b-input-group-prepend>
                  <b-form-input
                    type="text"
                    class="form-control"
                    placeholder="Email"
                    autocomplete="email"
                    v-model="userForm.email"
                  />
                </b-input-group>

                <b-input-group class="mb-3">
                  <b-input-group-prepend>
                    <b-input-group-text
                      ><i class="icon-user"></i
                    ></b-input-group-text>
                  </b-input-group-prepend>
                  <b-form-input
                    type="text"
                    class="form-control"
                    placeholder="Name"
                    autocomplete="Name"
                    v-model="userForm.name"
                  />
                </b-input-group>
                <b-input-group class="mb-3">
                  <b-input-group-prepend>
                    <b-input-group-text
                      ><i class="icon-lock"></i
                    ></b-input-group-text>
                  </b-input-group-prepend>
                  <b-form-input
                    type="password"
                    class="form-control"
                    placeholder="Password"
                    autocomplete="new-password"
                    v-model="userForm.password"
                  />
                </b-input-group>

                <b-input-group class="mb-4">
                  <b-input-group-prepend>
                    <b-input-group-text
                      ><i class="icon-lock"></i
                    ></b-input-group-text>
                  </b-input-group-prepend>
                  <b-form-input
                    type="password"
                    class="form-control"
                    placeholder="Repeat password"
                    autocomplete="new-password"
                    v-model="rePassword"
                  />
                </b-input-group>

                <b-row>
                  <b-col xs="12" md="6">
                    <b-form-checkbox
                      :plain="true"
                      value="1"
                      unchecked-value="0"
                      v-model="userForm.userRole.so_luong_du_tru"
                      >Số lượng dự trù</b-form-checkbox
                    >
                    <b-form-checkbox
                      :plain="true"
                      value="1"
                      unchecked-value="0"
                      v-model="userForm.userRole.chinh_sua_cong_thuc"
                      >Chỉnh sửa công thức</b-form-checkbox
                    >
                    <b-form-checkbox
                      :plain="true"
                      value="1"
                      unchecked-value="0"
                      v-model="userForm.userRole.nhap_thong_so"
                      >Nhập thông số</b-form-checkbox
                    >
                    <b-form-checkbox
                      :plain="true"
                      value="1"
                      unchecked-value="0"
                      v-model="userForm.userRole.tinh_gia_loi_nhuan"
                      >Tính giá/Lợi nhuận</b-form-checkbox
                    >
                    <b-form-checkbox
                      :plain="true"
                      value="1"
                      unchecked-value="0"
                      v-model="userForm.userRole.tra_cuu_san_pham"
                      >Tra cứu sản phẩm</b-form-checkbox
                    >
                  </b-col>
                  <b-col xs="12" md="6">
                    <b-form-checkbox
                      :plain="true"
                      value="1"
                      unchecked-value="0"
                      v-model="userForm.userRole.import_excel"
                      >Import excel</b-form-checkbox
                    >
                    <b-form-checkbox
                      :plain="true"
                      value="1"
                      unchecked-value="0"
                      v-model="userForm.userRole.cai_dat_thong_so"
                      >Cài đặt thông số</b-form-checkbox
                    >
                    <b-form-checkbox
                      :plain="true"
                      value="1"
                      unchecked-value="0"
                      v-model="userForm.userRole.dang_ky_tai_khoan"
                      >Đăng ký tài khoản</b-form-checkbox
                    >
                    <b-form-checkbox
                      :plain="true"
                      value="1"
                      unchecked-value="0"
                      v-model="userForm.userRole.cai_dat_quyen"
                      >Cài đặt quyền</b-form-checkbox
                    >
                    <b-form-checkbox
                      :plain="true"
                      value="1"
                      unchecked-value="0"
                      v-model="userForm.userRole.tra_cuu_lich_su"
                      >Tra cứu lịch sử</b-form-checkbox
                    >
                  </b-col>
                </b-row>

                <b-button variant="success" block v-on:click="register"
                  >Create Account</b-button
                >
              </b-form>
            </b-card-body>
          </b-card>
        </b-col>
      </b-row>
    </div>
  </div>
</template>

<script>
export default {
  name: "Register",
  data() {
    return {
      dataCheck: {
        level: 0,
        messageEr: "",
        isCorrect: false // flag to show error msg
      },
      rePassword: "12345678",
      userForm: {
        username: "tvtruong",
        email: "truong.tran3964@gmail.com",
        name: "Trường Trần",
        password: "12345678",
        userRole: {
          so_luong_du_tru: 0,
          chinh_sua_cong_thuc: 0,
          nhap_thong_so: 0,
          tinh_gia_loi_nhuan: 0,
          tra_cuu_san_pham: 0,
          import_excel: 0,
          cai_dat_thong_so: 0,
          dang_ky_tai_khoan: 0,
          cai_dat_quyen: 0,
          tra_cuu_lich_su: 0
        }
      }
    };
  },
  methods: {
    async register() {
      console.log("***username: " + this.userForm.username);
      console.log("***email: " + this.userForm.email);
      console.log("***pass: " + this.userForm.password);

      if (this.userForm.username.trim() == "") {
        this.dataCheck.isCorrect = false;
        this.dataCheck.messageEr = "*Vui lòng nhập user name";
      } else if (this.userForm.email.trim() == "") {
        this.dataCheck.isCorrect = false;
        this.dataCheck.messageEr = "*Vui lòng nhập email";
      } else if (this.userForm.password.trim() == "") {
        this.dataCheck.isCorrect = false;
        this.dataCheck.messageEr = "*Vui lòng nhập password";
        // } else if (this.userForm.password.length < 8) {
        //   this.dataCheck.isCorrect = false;
        //   this.dataCheck.messageEr = "*Password phải nhiều hơn 8 ký tự";
      } else if (this.userForm.password.trim() != this.rePassword.trim()) {
        this.dataCheck.isCorrect = false;
        this.dataCheck.messageEr = "*Hai mật khẩu không giống nhau";
      } else {
        await this.$axios
          .post("users", this.userForm)
          .then(() => {
            this.dataCheck.isCorrect = true;
            this.$router.push("/");
          })
          .catch(error => {
            console.log("***error: " + error.message);
            console.log("***error code: " + error);
            this.dataCheck.isCorrect = false;
            // if(error.response.data.message.username[0] != null ) {
            //    this.dataCheck.messageEr = "*Lỗi User name: " + error.response.data.message.username[0];
            // } else if(error.response.data.message.email[0] != null ) {
            //    this.dataCheck.messageEr = "*Lỗi Email: " + error.response.data.message.username[0];
            // } else {
            //   this.dataCheck.messageEr = "*Có lỗi!, Vui lòng thử lại";
            // }
            try {
              this.dataCheck.messageEr =
                "*Lỗi user name: " + error.response.data.message.username[0];
            } catch (error) {
              try {
                this.dataCheck.messageEr =
                  "*Lỗi email: " + error.response.data.message.email[0];
              } catch (error) {
                this.dataCheck.messageEr = "*Có lỗi!... Vui lòng thử lại";
              }
            }
          });
      }
    }
  }
};
</script>
