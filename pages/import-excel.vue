<template>
  <div class="animated fadeIn">
    <v-app>
      <b-card no-body>
        <b-card-header>
          <strong>Import Excel</strong>
        </b-card-header>
        <b-card-body>
          <b-row class="text-center" align-h="center">
            <b-col md="auto" align-self="start">
              <v-select
                dense
                v-model="selectValue"
                :items="drop.type.importList"
                color="primary"
                label="Loại file import"
              ></v-select>
            </b-col>
            <b-col sm="5">
              <v-file-input
                ref="fileInput"
                @change="selectFile"
                label="Import file"
                accept=".xlsx, .xls, .xlsm, .xlt, .xlam, .xla, .xlw, .xlr"
                show-size
                outlined
                dense
              ></v-file-input>
            </b-col>
            <b-col md="auto">
              <v-btn
                :loading="loadingUpdate"
                :disabled="loadingUpdate"
                color="primary"
                class="ma-2 white--text"
                @click="submitFile"
              >
                Cập Nhật
                <v-icon right dark>
                  mdi-cloud-upload
                </v-icon>
              </v-btn>
            </b-col>
          </b-row>
        </b-card-body>
      </b-card>

      <b-row>
        <b-col sm="12">
          <v-data-table
            fixed-header
            height="500px"
            :headers="headers"
            :items="desserts"
            :page.sync="page"
            :items-per-page="itemsPerPage"
            hide-default-footer
            class="elevation-1"
            @page-count="pageCount = $event"
            :loading="isLoading"
            loading-text="Đang tải dữ liệu... Vui lòng đợi"
          >
          </v-data-table>
          <div class="text-center pt-2">
            <v-pagination v-model="page" :length="pageCount"></v-pagination>
          </div>
        </b-col>
      </b-row>
      <v-snackbar
        v-model="snack.isShow"
        :timeout="3000"
        :color="snack.snackColor"
      >
        {{ snack.snackText }}

        <template v-slot:action="{ attrs }">
          <v-btn v-bind="attrs" text @click="snack.isShow = false">
            Close
          </v-btn>
        </template>
      </v-snackbar>
      <v-dialog v-model="dialogNoti.isShow" persistent max-width="450" class="">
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
                  @click="dialogNoti.isShow = false"
                >
                  Ok
                </v-btn>
              </b-col>
            </b-row>
          </v-card-actions>
        </v-card>
      </v-dialog>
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

export default {
  data: () => ({
    page: 1,
    pageCount: 1,
    itemsPerPage: 50,

    snack: { isShow: false, snackColor: "", snackText: "" },

    dialogNoti: {
      isShow: false,
      bg: "#f86c6b",
      cl: "#fff",
      title: "Lỗi !!!",
      content: "Có lỗi trong quá trình xử lý, vui lòng thử lại."
    },

    loadingUpdate: false, // for button loading
    isLoading: false, // loading data table
    currentFile: undefined,
    filename: null,
    dataFile: "",

    selectValue: "Sản phẩm",
    drop: {
      type: {
        importList: ["Sản phẩm", "Nguyên liệu", "Bao bì"]
      }
    },

    headers_product: [
      { text: "Mã sản phẩm", value: "sku", class: "headers_bg" },
      {
        text: "Tên sản phẩm",
        value: "name",
        class: "headers_bg"
      },
      {
        text: "Quy cách",
        value: "packingType",
        class: "headers_bg"
      },
      { text: "Loại", value: "unit", class: "headers_bg" },
      { text: "Nhóm", value: "group", class: "headers_bg" }
    ],

    headers_material: [
      { text: "Mã sản phẩm", value: "sku", class: "headers_bg" },
      {
        text: "Tên sản phẩm",
        value: "name",
        class: "headers_bg"
      },
      {
        text: "Quy cách",
        value: "packingType",
        class: "headers_bg"
      },
      { text: "Trọng lượng", value: "size", class: "headers_bg" },
      { text: "Loại", value: "unit", class: "headers_bg" },
      { text: "Giá", value: "price", class: "headers_bg" },
      { text: "Nhóm", value: "group", class: "headers_bg" }
    ],
    headers: [],
    desserts: []
  }),

  created() {
    this.loading = false;
    this.headers = this.headers_product;
  },

  // mounted() {
  //   this.fetch();
  // },
  watch: {
    selectValue(val) {
      if (val == "Sản phẩm") this.headers = this.headers_product;
      else this.headers = this.headers_material;
    }
  },
  methods: {
    testFunc() {
      console.log("*****aac");
      var newValue = [1, 2, 3, 4];
      this.$store.commit("setDataArray", newValue);
    },
    selectFile(file) {
      this.currentFile = file;
    },
    async submitFile() {
      this.desserts = [];
      if (this.currentFile == undefined) {
        this.showSnack("error", "Vui lòng chọn file");
        return;
      }

      let formData = new FormData();
      formData.append("file", this.currentFile);
      this.loadingUpdate = true;
      this.isLoading = true;
      console.log("***Type: " + this.selectValue);
      var api = "/import/product";
      if (this.selectValue == "Nguyên liệu") api = "/import/raw-material";
      else if (this.selectValue == "Bao bì") api = "/import/packaging";
      else api = "/import/product";
      console.log("***api: " + api);

      await this.$axios
        .post(api, formData, {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        })
        .then(response => {
          this.loadingUpdate = false;
          this.isLoading = false;
          this.currentFile = undefined;
          this.$refs.fileInput.reset();
          this.showSnack("success", "Import file thành công");

          this.desserts = response.data.data;
        })
        .catch(error => {
          console.log("***error: " + error.message);
          this.loadingUpdate = false;
          this.isLoading = false;
          this.dialogNoti.isShow = true;
          // this.dialogNoti.dialog = true;
        });
    },
    showSnack(color, content) {
      this.snack.isShow = true;
      this.snack.snackColor = color;
      this.snack.snackText = content;
    }
  }
};
</script>
ư