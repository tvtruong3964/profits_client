<template>
  <div class="animated fadeIn">
    <v-app>
      <b-card no-body>
        <b-card-header>
          <strong>Import đơn hàng</strong>
        </b-card-header>
        <b-card-body>
          <b-row class="text-center" align-h="center">
            <b-col sm="5">
              <v-file-input
                ref="fileInput"
                @change="selectFile"
                label="Import đơn hàng"
                accept=".xlsx"
                show-size
                outlined
                dense
              ></v-file-input>
            </b-col>
            <b-col md="auto">
              <v-btn
                :loading="loadingUpdateFile"
                :disabled="loadingUpdateFile"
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
            height="300px"
            :headers="headers_order"
            :items="order"
            :items-per-page="itemsPerPage"
            :loading="isLoading"
            hide-default-footer
            class="elevation-1"
            loading-text="Đang tải dữ liệu... Vui lòng đợi"
          >
            <template v-slot:top>
              <v-toolbar flat>
                <v-spacer></v-spacer>
                <v-btn
                  :loading="loadingUpdate"
                  :disabled="loadingUpdate"
                  color="teal"
                  class="ma-2 white--text"
                  @click="updateOrder"
                >
                  Tra Cứu
                  <v-icon right dark>
                    mdi-cached
                  </v-icon>
                </v-btn>
              </v-toolbar>
            </template>
            <template v-slot:[`item.active`]="{ item }">
              <b-form-checkbox
                :plain="true"
                v-model="item.active"
                @input="selectClick(item)"
              ></b-form-checkbox>
            </template>
          </v-data-table>
        </b-col>
      </b-row>
      <b-row>
        <b-col lg="6">
          <v-data-table
            fixed-header
            height="300px"
            :headers="headers_material"
            :items="resources"
            :items-per-page="itemsPerPage"
            :loading="isLoading"
            hide-default-footer
            class="elevation-1"
            loading-text="Đang tải dữ liệu... Vui lòng đợi"
          >
            <template v-slot:top>
              <v-toolbar flat>
                <v-toolbar-title>Danh Mục Nguyên Liệu</v-toolbar-title>
                <v-spacer></v-spacer>
                <download-excel
                  class="btn btn-default "
                  :data="resources"
                  :fields="json_fields"
                  worksheet="Danh mục"
                  name="danh_muc_san_pham.xls"
                >
                  <v-btn small class="mx-2" fab dark color="success">
                    <v-icon>
                      mdi-format-list-bulleted-square
                    </v-icon>
                  </v-btn>
                </download-excel>
              </v-toolbar>
            </template>
          </v-data-table>
        </b-col>

        <b-col lg="6">
          <v-data-table
            fixed-header
            height="300px"
            :headers="headers_material"
            :items="packaging"
            :items-per-page="itemsPerPage"
            :loading="isLoading"
            hide-default-footer
            class="elevation-1"
            loading-text="Đang tải dữ liệu... Vui lòng đợi"
          >
            <template v-slot:top>
              <v-toolbar flat>
                <v-toolbar-title>Danh Mục Bao Bì</v-toolbar-title>
                <v-spacer></v-spacer>
                <download-excel
                  class="btn btn-default "
                  :data="packaging"
                  :fields="json_fields"
                  worksheet="Danh mục"
                  name="danh_muc_bao_bi.xls"
                >
                  <v-btn small class="mx-2" fab dark color="success">
                    <v-icon>
                      mdi-format-list-bulleted-square
                    </v-icon>
                  </v-btn>
                </download-excel>
              </v-toolbar>
            </template>
          </v-data-table>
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
import JsonExcel from "vue-json-excel";

Vue.component("downloadExcel", JsonExcel);

export default {
  data: () => ({
    page: 1,
    pageCount: 1,
    itemsPerPage: 1000,
    dialog: false,
    dialogDelete: false,
    snack: { isShow: false, snackColor: "", snackText: "" },

    dialogNoti: {
      isShow: false,
      bg: "#f86c6b",
      cl: "#fff",
      title: "Lỗi !!!",
      content: "Có lỗi trong quá trình xử lý, vui lòng thử lại."
    },

    loadingUpdate: false, // for button loading
    loadingUpdateFile: false, // for button loading
    isLoading: false, // loading data table
    currentFile: undefined,

    json_fields: {
      "Mã nguyên liệu": "sku",
      "Tên nguyên liệu": "name",
      "Số lượng": "size",
      "Đơn vị": "unit"
    },
    json_meta: [
      [
        {
          key: "charset",
          value: "utf-8"
        }
      ]
    ],
    headers_order: [
      { text: "Mã sản phẩm", value: "sku", class: "headers_bg" },
      {
        text: "Tên sản phẩm",
        value: "name",
        class: "headers_bg"
      },
      { text: "Loại", value: "unit", class: "headers_bg" },
      { text: "Số lượng", value: "size", class: "headers_bg" },
      {
        text: "Quy cách",
        value: "packing",
        class: "headers_bg"
      },
      { text: "Chọn", value: "active", sortable: false, class: "headers_bg" }
    ],
    headers_material: [
      { text: "Mã nguyên liệu", value: "sku", class: "headers_bg" },
      {
        text: "Tên nguyên liệu",
        value: "name",
        class: "headers_bg"
      },
      {
        text: "Số lượng",
        value: "size",
        class: "headers_bg"
      },
      { text: "Đơn vị", value: "unit", class: "headers_bg" }
    ],
    order: [],
    resources: [],
    packaging: []
  }),

  created() {
    // this.initialize();
    this.loading = false;
  },

  // mounted() {
  //   this.fetch();
  // },

  methods: {
    selectFile(file) {
      this.currentFile = file;
    },
    async submitFile() {
      this.order = [];
      this.packaging = [];
      this.resources = [];
      if (this.currentFile == undefined) {
        this.showSnack("error", "Vui lòng chọn file");
        return;
      }
      let formData = new FormData();
      formData.append("file", this.currentFile);
      this.loadingUpdateFile = true;
      this.isLoading = true;
      await this.$axios
        .post("/import/order", formData, {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        })
        .then(response => {
          this.loadingUpdateFile = false;
          this.isLoading = false;
          // this.currentFile = undefined;
          // this.$refs.fileInput.reset();
          this.showSnack("success", "Import file thành công");

          var templeteArray;
          templeteArray = response.data.data.products.map(item => {
            var data = {};
            data["sku"] = item.sku;
            data["name"] = item.name;

            data["unit"] = item.unit;
            data["size"] = this.formatNumber(Number(item.size).toFixed(0));
            data["packing"] = item.packing;
            data["active"] = true;
            return data;
          });
          this.order = templeteArray;

          templeteArray = response.data.data.materials.map(item => {
            var data = {};
            data["sku"] = item.sku;
            data["name"] = item.name;
            data["unit"] = item.unit;
            //data["size"] = item.size;
            data["size"] = this.formatNumber(Number(item.size).toFixed(3));

            return data;
          });
          this.resources = templeteArray;

          templeteArray = response.data.data.packaging.map(item => {
            var data = {};
            data["sku"] = item.sku;
            data["name"] = item.name;
            data["unit"] = item.unit;
            //data["size"] = item.size;
            data["size"] = this.formatNumber(Number(item.size).toFixed(3));

            return data;
          });
          this.packaging = templeteArray;
        })
        .catch(error => {
          console.log("***error: " + error.message);
          this.loadingUpdateFile = false;
          this.isLoading = false;
          this.dialogNoti.isShow = true;
        });
    },
    updateOrder() {
      var newOrderArray;
      newOrderArray = this.order.map(item => {
        var data = {};
        if (!item.active) {
          return;
        }

        data["sku"] = item.sku;
        data["name"] = item.name;
        data["unit"] = item.unit;
        data["size"] = item.size.replace(/,/g, "");
        data["packing"] = item.packing;
        return data;
      }).filter(item => {
        return item != null;
      });
      var data = {}
     // data["products"] = newOrderArray;
      this.updateData(newOrderArray);
      
    },
    async updateData(data) {
      console.log("***fetch is click");
      this.isLoading = true;
      this.loadingUpdate = true;
      this.resources = [];
      this.packaging = [];
      await this.$axios
        .post("order", { products: data })
        .then(response => {
          this.isLoading = false;
          this.loadingUpdate = false;

          var templeteArray;
          templeteArray = response.data.data.materials.map(item => {
            var data = {};
            data["sku"] = item.sku;
            data["name"] = item.name;
            data["unit"] = item.unit;
            //data["size"] = item.size;
            data["size"] = this.formatNumber(Number(item.size).toFixed(3));

            return data;
          });

          this.resources = templeteArray;
          this.packaging = response.data.data.packaging;
        })
        .catch(error => {
          console.log("***error: " + error.message);
          console.log("***error code: " + error);
          this.isLoading = false;
          this.loadingUpdate = false;
          this.dialogNoti.isShow = true;
        });
    },
    selectClick(item) {
    //  console.log("***Item: " + item.name);
    },
    showSnack(color, content) {
      this.snack.isShow = true;
      this.snack.snackColor = color;
      this.snack.snackText = content;
    },
    formatNumber(num) {
      return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1,");
    }
  }
};
</script>
