<template>
  <div class="animated fadeIn">
    <v-app>
      <b-row>
        <b-col sm="12">
          <v-data-table
            fixed-header
            height="500px"
            :headers="headers"
            :items="desserts"
            :items-per-page="itemsPerPage"
            :loading="isLoading"
            hide-default-footer
            class="elevation-1"
            loading-text="Đang tải dữ liệu... Vui lòng đợi"
          >
            <template v-slot:[`item.so_luong_du_tru`]="{ item }">
              <b-form-checkbox
                :plain="true"
                v-model="item.so_luong_du_tru"
                @input="selectClick(item)"
              ></b-form-checkbox>
            </template>
            <template v-slot:[`item.chinh_sua_cong_thuc`]="{ item }">
              <b-form-checkbox
                :plain="true"
                v-model="item.chinh_sua_cong_thuc"
                @input="selectClick(item)"
              ></b-form-checkbox>
            </template>
            <template v-slot:[`item.nhap_thong_so`]="{ item }">
              <b-form-checkbox
                :plain="true"
                v-model="item.nhap_thong_so"
                @input="selectClick(item)"
              ></b-form-checkbox>
            </template>
            <template v-slot:[`item.tinh_gia_loi_nhuan`]="{ item }">
              <b-form-checkbox
                :plain="true"
                v-model="item.tinh_gia_loi_nhuan"
                @input="selectClick(item)"
              ></b-form-checkbox>
            </template>
            <template v-slot:[`item.tra_cuu_san_pham`]="{ item }">
              <b-form-checkbox
                :plain="true"
                v-model="item.tra_cuu_san_pham"
                @input="selectClick(item)"
              ></b-form-checkbox>
            </template>
            <template v-slot:[`item.import_excel`]="{ item }">
              <b-form-checkbox
                :plain="true"
                v-model="item.import_excel"
                @input="selectClick(item)"
              ></b-form-checkbox>
            </template>
            <template v-slot:[`item.cai_dat_thong_so`]="{ item }">
              <b-form-checkbox
                :plain="true"
                v-model="item.cai_dat_thong_so"
                @input="selectClick(item)"
              ></b-form-checkbox>
            </template>
            <template v-slot:[`item.dang_ky_tai_khoan`]="{ item }">
              <b-form-checkbox
                :plain="true"
                v-model="item.dang_ky_tai_khoan"
                @input="selectClick(item)"
              ></b-form-checkbox>
            </template>
            <template v-slot:[`item.cai_dat_quyen`]="{ item }">
              <b-form-checkbox
                :plain="true"
                v-model="item.cai_dat_quyen"
                @input="selectClick(item)"
              ></b-form-checkbox>
            </template>
            <template v-slot:[`item.tra_cuu_lich_su`]="{ item }">
              <b-form-checkbox
                :plain="true"
                v-model="item.tra_cuu_lich_su"
                @input="selectClick(item)"
              ></b-form-checkbox>
            </template>
          </v-data-table>
        </b-col>
      </b-row>
      <b-row class="text-center" align-h="center">
        <b-col md="auto">
          <v-btn
            :loading="loadingUpdate"
            :disabled="loadingUpdate"
            color="success"
            class="ma-2 white--text"
            @click="update"
          >
            Cập Nhật
            <v-icon right dark>
              mdi-cloud-upload
            </v-icon>
          </v-btn>
        </b-col>
      </b-row>
      <v-dialog v-model="dialogNoti.dialog" persistent max-width="450" class="">
        <v-card>
          <b-card-header
            v-bind:style="{ background: dialogNoti.bg, color: dialogNoti.cl }"
            class="card-header-error headline"
          >
            <strong>{{ dialogNoti.title }}</strong>
          </b-card-header>
          <b-row class="text-center" align-h="center">
            <b-col md="auto">
              <v-card-title class="text-center">
                {{ dialogNoti.content }}
              </v-card-title>
            </b-col>
          </b-row>

          <v-card-actions>
            <b-row class="text-center" align-h="center">
              <b-col md="auto">
                <v-btn
                  class="font-weight-bold"
                  color="error darken-1"
                  text
                  @click="dialogNoti.dialog = false"
                >
                  Ok
                </v-btn>
              </b-col>
            </b-row>
          </v-card-actions>
        </v-card>
      </v-dialog>
      <v-snackbar v-model="snack" :timeout="5000" :color="snackColor">
        {{ snackText }}

        <template v-slot:action="{ attrs }">
          <v-btn v-bind="attrs" text @click="snack = false">
            Close
          </v-btn>
        </template>
      </v-snackbar>
    </v-app>
  </div>
</template>

<style>
.btn-primary {
  color: #fff;
}
.v-application.v-application--is-ltr.theme--light {
  background-color: rgba(255, 255, 255, 0) !important;
}
.headers_bg {
  background-color: #f0f3f5 !important;
}
.v-toolbar {
  background-color: #f0f3f5 !important;
}
</style>

<script>
import Vue from "vue";
import JsonExcel from "vue-json-excel";
import nav from "@/_nav";

Vue.component("downloadExcel", JsonExcel);

export default {
  data: () => ({
    page: 1,
    pageCount: 1,
    itemsPerPage: 1000,
    loadingUpdate: false,
    isLoading: false,
    dialogNoti: {
      dialog: false,
      bg: "#f86c6b",
      cl: "#fff",
      title: "Lỗi !!!",
      content: "Có lỗi trong quá trình xử lý, vui lòng thử lại."
    },
    // for snack
    snack: false,
    snackColor: "",
    snackText: "",
    json_fields: {
      "Người dùng": "user",
      "Tên sản phẩm": "name",
      "Quy cách": "packingType",
      Loại: "unit",
      Nhóm: "group"
    },
    json_meta: [
      [
        {
          key: "charset",
          value: "utf-8"
        }
      ]
    ],
    headers: [],
    dataForm: {
      limit: 100,
      paging: 1,
      page: 1,
      sort: "name",
      direction: "asc"
    },

    desserts: [],
    dataUpdate: []
  }),

  created() {
    // this.initialize();
    this.loading = false;
  },

  mounted() {
    this.headers = nav.headers_cai_dat_quyen;
    this.fetch();
  },

  methods: {
    stopLoading() {
      this.isLoading = false;
    },
    startLoading() {
      this.isLoading = true;
    },
    async update() {
      console.log("***update is click");
      this.loadingUpdate = true;
      await this.$axios
        .put("users/update-all-user", this.dataUpdate)
        .then(response => {
          this.loadingUpdate = false;
          console.log("***response: " + response.data.data);
          console.log("***response status_code: " + response.data.status_code);
          if (response.data.status_code == 200) this.showSnack("success", "Cập nhật thành công.")
          else this.dialogNoti.dialog = true;
        })
        .catch(error => {
          this.loadingUpdate = false;
          console.log("***error: " + error.message);
          console.log("***error code: " + error.response.status);
          this.dialogNoti.dialog = true;
        });
    },
    async fetch() {
      console.log("***fetch is click");
      this.isLoading = true;
      this.desserts = [];
      await this.$axios
        .get("users")
        .then(response => {
          this.isLoading = false;
          var userArray;
          console.log("***response: " + response.data.data);
          //     this.dataUpdate = response.data.data;
          userArray = response.data.data.map(item => {
            var data = {};
            data["id"] = item.id;
            data["email"] = item.email;
            data["so_luong_du_tru"] =
              item.userRole.so_luong_du_tru == 1 ? true : false;
            data["chinh_sua_cong_thuc"] =
              item.userRole.chinh_sua_cong_thuc == 1 ? true : false;
            data["nhap_thong_so"] =
              item.userRole.nhap_thong_so == 1 ? true : false;
            data["tinh_gia_loi_nhuan"] =
              item.userRole.tinh_gia_loi_nhuan == 1 ? true : false;
            data["tra_cuu_san_pham"] =
              item.userRole.tra_cuu_san_pham == 1 ? true : false;
            data["import_excel"] =
              item.userRole.import_excel == 1 ? true : false;
            data["cai_dat_thong_so"] =
              item.userRole.cai_dat_thong_so == 1 ? true : false;
            data["dang_ky_tai_khoan"] =
              item.userRole.dang_ky_tai_khoan == 1 ? true : false;
            data["cai_dat_quyen"] =
              item.userRole.cai_dat_quyen == 1 ? true : false;
            data["tra_cuu_lich_su"] =
              item.userRole.tra_cuu_lich_su == 1 ? true : false;
            //    console.log(data)
            // debugger;
            return data;
          });

          this.desserts = userArray;
          // debugger;

          // //  debugger
          // var product;
          // for (product of this.items) {
          //   console.log("***name: " + product.name);
          // }
        })
        .catch(error => {
          console.log("***error: " + error.message);
          console.log("***error code: " + error);
          this.isLoading = false;
          this.dialogNoti.dialog = true;
        });
    },
    selectClick(item) {
      this.dataUpdate = this.desserts.map(tValue => {
        var data = {};
        data["id"] = tValue.id;
        // data["email"] = tValue.email;
        if (!data.userRole) data.userRole = {};
        data.userRole.so_luong_du_tru = tValue.so_luong_du_tru ? 1 : 0;
        data.userRole.chinh_sua_cong_thuc = tValue.chinh_sua_cong_thuc ? 1 : 0;
        data.userRole.nhap_thong_so = tValue.nhap_thong_so ? 1 : 0;
        data.userRole.tinh_gia_loi_nhuan = tValue.tinh_gia_loi_nhuan ? 1 : 0;
        data.userRole.tra_cuu_san_pham = tValue.tra_cuu_san_pham ? 1 : 0;
        data.userRole.import_excel = tValue.import_excel ? 1 : 0;
        data.userRole.cai_dat_thong_so = tValue.cai_dat_thong_so ? 1 : 0;
        data.userRole.dang_ky_tai_khoan = tValue.dang_ky_tai_khoan ? 1 : 0;
        data.userRole.cai_dat_quyen = tValue.cai_dat_quyen ? 1 : 0;
        data.userRole.tra_cuu_lich_su = tValue.tra_cuu_lich_su ? 1 : 0;
        return data;
      });

    }, 
    showSnack(color, content) {
      this.snack = true;
      this.snackColor = color;
      this.snackText = content;
    }
  }
};
</script>
