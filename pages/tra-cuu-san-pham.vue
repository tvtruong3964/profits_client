<template>
  <div class="animated fadeIn">
    <v-app>
      <b-card no-body>
        <b-card-header>
          <strong></strong>
        </b-card-header>
        <b-card-body>
          <b-row class="text-center" align-h="center">
            <b-col md="auto" align-self="end">
              <v-select
                v-if="!isLoadingGroup"
                dense
                @change="groupItemClick"
                v-model="drop.group.currentSelect"
                :items="
                  drop.group.items.map(item => {
                    return item.sku + '\xa0\xa0-\xa0\xa0' + item.name;
                  })
                "
                color="primary"
                label="Đại Lý"
              ></v-select>

              <v-progress-circular
                v-else
                indeterminate
                color="green"
              ></v-progress-circular>
            </b-col>
            <b-col md="auto" align-self="end">
              <v-text-field
                v-model="dataFilter.name"
                @keyup.enter="enterFilter"
                dense
                label="Theo tên"
                prepend-inner-icon="mdi-magnify"
              ></v-text-field>
            </b-col>
            <b-col md="auto" align-self="end">
              <v-text-field
                v-model="dataFilter.sku"
                @keyup.enter="enterFilter"
                dense
                label="Theo mã"
                prepend-inner-icon="mdi-magnify"
              ></v-text-field>
            </b-col>
            <!--
            <b-col md="auto" align-self="end">
              <v-text-field
                v-model="dataFilter.type"
                @keyup.enter="enterFilter"
                dense
                label="Theo quy cách"
                prepend-inner-icon="mdi-magnify"
              ></v-text-field>
            </b-col>
            -->
          </b-row>
        </b-card-body>
      </b-card>
      <b-row>
        <b-col sm="12">
          <v-data-table
            fixed-header
            height="600px"
            :headers="headers"
            :items="desserts"
            :items-per-page="itemsPerPage"
            :loading="isLoading"
            hide-default-footer
            class="elevation-1"
            loading-text="Đang tải dữ liệu... Vui lòng đợi"
            :item-class="itemRowBackground"
          >
            <template v-slot:top>
              <v-toolbar flat>
                <v-toolbar-title>Danh Mục Sản Phẩm</v-toolbar-title>
                <v-spacer></v-spacer>
                <v-btn
                  :loading="loading"
                  :disabled="loading"
                  color="warning"
                  class="ma-2 white--text"
                >
                  {{ valuePerPage }}
                </v-btn>

                <v-btn
                  :loading="loading"
                  :disabled="loading"
                  color="success"
                  class="ma-2 white--text"
                  @click="queryNext"
                >
                  Tra cứu tiếp
                  <v-icon right dark>
                    mdi-arrow-right
                  </v-icon>
                </v-btn>

                <v-btn
                  :loading="loading"
                  :disabled="loading"
                  color="success"
                  class="ma-2 white--text"
                  @click="beginQueryAll"
                >
                  Tất Cả
                  <v-icon right dark>
                    cui-audio-spectrum
                  </v-icon>
                </v-btn>
                <download-excel
                  class="btn btn-default "
                  :data="desserts"
                  :fields="json_fields"
                  worksheet="Sản phẩm"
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
            <template v-slot:[`item.status`]="{ item }">
              <v-chip :color="getColor(item.status)" dark>
                {{ item.status }}
              </v-chip>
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
      <v-overlay :value="overlay">
        <v-progress-circular
          color="primary"
          indeterminate
          size="50"
        ></v-progress-circular>
      </v-overlay>

      <v-overlay :value="overlayProcess">
        <b-card>
          <b-row class="text-center" align-h="center">
            <b-col md="auto">
              <v-progress-circular
                :rotate="360"
                :size="100"
                :width="10"
                :value="valueProcess"
                color="teal"
              >
                {{ valueProcess }}
              </v-progress-circular>
            </b-col>
          </b-row>
          <b-row class="text-center" align-h="center">
            <b-col md="auto">
              <v-btn
                :loading="loading"
                :disabled="loading"
                color="red"
                class="ma-2 white--text"
                @click="isCancelQueryAll = true"
              >
                Huỷ bỏ
                <v-icon right dark>
                  mdi-cancel
                </v-icon>
              </v-btn>
            </b-col>
          </b-row>
        </b-card>
      </v-overlay>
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
.warning-style {
  color: rgb(215, 70, 44);
}
.normal-style {
  color: rgb(0, 0, 0);
}
</style>

<script>
import Vue from "vue";
import JsonExcel from "vue-json-excel";
import nav from "@/_nav";
import axios from "axios";

Vue.component("downloadExcel", JsonExcel);
//const request = axios.CancelToken.source();

export default {
  data: () => ({
    request: null,

    page: 1,
    pageCount: 0,
    itemsPerPage: 10000,
    dialog: false,
    dialogDelete: false,
    isLoadingGroup: false,
    overlay: false,
    overlayProcess: false,
    valueProcess: 0,
    valuePerPage: "",

    isFinishQueryAll: false,
    isCancelQueryAll: false,

    totalPages: 0,
    totalRows: 0,
    currentPageQuery: 1,

    skuSelect: "",

    pagination: {},
    isLoading: false,

    snack: { isShow: false, snackColor: "", snackText: "" },

    dialogNoti: {
      isShow: false,
      bg: "#f86c6b",
      cl: "#fff",
      title: "Lỗi !!!",
      content: "Có lỗi trong quá trình xử lý, vui lòng thử lại."
    },

    loading: false, // for button loading

    drop: {
      group: {
        currentSelect: "",
        items: []
      }
    },

    dataProduct: {
      desiredProfit: "0",
      minProfit: "0"
    },

    json_fields: {
      "Mã sản phẩm": "product_sku",
      "Tên sản phẩm": "name",
      "Quy cách": "packing_type",
      "Giá bán hiện tại": "current_price",
      "% Lợi nhuận hiện tại": "current_percent_profit"
    },
    json_meta: [
      [
        {
          key: "charset",
          value: "utf-8"
        }
      ]
    ],
    headers: [
      { text: "Mã sản phẩm", value: "product_sku", class: "headers_bg" },
      {
        text: "Tên sản phẩm",
        value: "name",
        class: "headers_bg"
      },
      {
        text: "Quy cách",
        value: "packing_type",
        class: "headers_bg"
      },
      {
        text: "Giá bán hiện tại",
        value: "current_price",
        class: "headers_bg"
      },
      {
        text: "% Lợi nhuận hiện tại",
        value: "current_percent_profit",
        class: "headers_bg"
      },
      {
        text: "Trạng thái",
        value: "status",
        class: "headers_bg"
      }
    ],
    dataForm: {
      limit: 5,
      paging: 1,
      page: 1,
      sort: "name",
      direction: "asc",
      "agency-sku": "",
      name: "",
      sku: ""
    },
    dataFilter: {
      name: "",
      sku: "",
      type: "",
      drop: {
        searchTypeValue: "Ok",
        searchTypeList: ["OK, Cảnh báo"]
      }
    },

    desserts: []
  }),
  watch: {
    currentGroup(val) {
      console.log("***currentGroup: " + currentGroup);
    }
  },

  created() {
    // this.initialize();
    this.loading = false;
  },
  mounted() {
    this.fetchGroup();
  },

  methods: {
    onTextChangePrice(v) {
      console.log("***change: " + v);
      //  = this.formatNumber(v);
    },
    itemRowBackground: function(item) {
      return item.warning || item.currentWarning
        ? "warning-style"
        : "normal-style";
    },
    groupItemClick() {
      console.log("***currentSelect: " + this.drop.group.currentSelect);

      var arrayItem = this.drop.group.currentSelect.split("\xa0\xa0-\xa0\xa0");
      var skuItem = arrayItem[0];
      var name = arrayItem[1];

      this.dataForm["agency-sku"] = skuItem;
      this.skuSelect = skuItem;

      var index = this.drop.group.items.findIndex((element, index) => {
        if (element.sku === skuItem) {
          return true;
        }
      });

      console.log("***index: " + index);
      this.dataProduct.minProfit = this.drop.group.items[index].minProfit;
      this.dataProduct.desiredProfit = this.drop.group.items[
        index
      ].desiredProfit;

      this.queryProduct();
    },
    enterFilter() {
      
      this.queryProduct();
    },

    async fetchGroup() {
      console.log("*** fetch group");
      this.isLoadingGroup = true;
      await this.$axios
        .get("customer-setting")
        .then(response => {
          this.isLoadingGroup = false;
          this.drop.group.items = response.data.data;
          if (this.drop.group.items.length > 0)
            this.drop.group.currentSelect =
              this.drop.group.items[0].sku +
              "\xa0\xa0-\xa0\xa0" +
              this.drop.group.items[0].name;
          this.dataProduct.minProfit = this.drop.group.items[0].minProfit;
          this.dataProduct.desiredProfit = this.drop.group.items[0].desiredProfit;

          this.dataForm["agency-sku"] = this.drop.group.items[0].sku;
          this.skuSelect = this.drop.group.items[0].sku;

          this.queryProduct();
        })
        .catch(error => {
          console.log("***error: " + error.message);
          console.log("***error code: " + error);
          this.isLoadingGroup = false;
          this.dialogNoti.isShow = true;
          this.dialogNoti.content = "Có lỗi trong quá trình tải nhóm KH";
        });
    },

    queryNext() {
      if (this.currentPageQuery < this.totalPages && !this.isFinishQueryAll) {
        this.currentPageQuery += 1;
        console.log("***query next page: " + this.currentPageQuery);
        this.fetch();
      }
    },

    queryProduct() {
      this.desserts = [];
      this.dataForm.name = this.dataFilter.name;
      this.dataForm.sku = this.dataFilter.sku;
      this.fetch();
      this.isFinishQueryAll = false;
    },

    async fetch() {
      console.log("***fetch");
      this.isLoading = true;

      this.dataForm.page = this.currentPageQuery;
      await this.$axios
        .get("agency-price", { params: this.dataForm })
        .then(response => {
          console.log("***get response fetch");
          this.isLoading = false;
          this.totalRows = response.data.total;
          this.totalPages = response.data.last_page;

          var templeteArray;

          // console.log("***get totalPages: " + this.totalPages);

          templeteArray = response.data.data.map(item => {
            var data = {};
            data["product_sku"] = item.product_sku;
            data["name"] = item.name;
            data["packing_type"] = item.packing_type;
            data["price"] = this.formatNumber(Number(item.price).toFixed(3));
            data["origin_price"] = this.formatNumber(
              Number(item.origin_price).toFixed(3)
            );
            data["percent_profit"] = this.formatNumber(
              Number(item.percent_profit).toFixed(2)
            );

            data["current_price"] = this.formatNumber(
              Number(item.current_price).toFixed(3)
            );
            data["current_percent_profit"] = this.formatNumber(
              Number(item.current_percent_profit).toFixed(2)
            );
            if (item.warning || item.currentWarning) {
              data["status"] = "Warning";
            } else {
              data["status"] = "\xa0\xa0\xa0\xa0Ok\xa0\xa0\xa0\xa0";
            }

            return data;
          });

          console.log("***end response fetch");
          this.desserts = this.desserts.concat(templeteArray);
          // set title current / total page
          this.valuePerPage =
            this.desserts.length.toString() + "/" + this.totalRows.toString();
        })
        .catch(error => {
          this.isLoading = false;
          this.dialogNoti.isShow = true;

          console.log("***error: " + error.message);
          console.log("***error code: " + error);
        });
    },

    beginQueryAll() {
      this.desserts = [];
      this.dataForm.page = 1;
      this.overlayProcess = true;
      this.isFinishQueryAll = false;
      this.isCancelQueryAll = false;
      this.dataForm.name = this.dataFilter.name;
      this.dataForm.sku = this.dataFilter.sku;
      this.fetchAllData();
    },

    cancelRequestAll() {
      console.log("***Cancel request");
      this.request.cancel();
      this.clearOldRequest("Cancelled");
    },
    clearOldRequest(msg) {
      this.request.msg = msg;
      this.request = null;
    },
    logResponseErrors(err) {
      if (axios.isCancel(err)) {
        console.log("Request cancelled");
      }
    },

    async fetchAllData() {
      console.log("***fetch fetchAllData");
      //   this.isLoading = true;
      this.valueProcess = (this.dataForm.page / this.totalPages) * 100;
      const axiosSource = axios.CancelToken.source();
      this.request = { cancel: axiosSource.cancel, msg: "Loading..." };
      await this.$axios
        .get(
          "agency-price",
          { params: this.dataForm },
          { cancelToken: axiosSource.token }
        )
        .then(response => {
          var templeteArray;

          console.log("***get page: " + this.dataForm.page);
          this.totalRows = response.data.total;
          this.totalPages = response.data.last_page;

          templeteArray = response.data.data.map(item => {
            var data = {};
            data["product_sku"] = item.product_sku;
            data["name"] = item.name;
            data["packing_type"] = item.packing_type;
            data["price"] = this.formatNumber(Number(item.price).toFixed(3));
            data["origin_price"] = this.formatNumber(
              Number(item.origin_price).toFixed(3)
            );
            data["percent_profit"] = this.formatNumber(
              Number(item.percent_profit).toFixed(2)
            );

            data["current_price"] = this.formatNumber(
              Number(item.current_price).toFixed(3)
            );
            data["current_percent_profit"] = this.formatNumber(
              Number(item.current_percent_profit).toFixed(2)
            );

            if (item.warning || item.currentWarning) {
              data["status"] = "Warning";
            } else {
              data["status"] = "\xa0\xa0\xa0\xa0Ok\xa0\xa0\xa0\xa0";
            }
            return data;
          });
          this.desserts = this.desserts.concat(templeteArray);
          this.valuePerPage =
            this.desserts.length.toString() + "/" + this.totalRows.toString();
          this.dataForm.page += 1;
          if (this.totalPages > 1 && this.dataForm.page <= this.totalPages && !this.isCancelQueryAll) {
            this.fetchAllData();
          } else {
            console.log("***Finish count: " + this.desserts.length);
            this.overlayProcess = false;
            this.valueProcess = 0;
            this.dataForm.page = 1;
            this.isFinishQueryAll = true;
            this.isCancelQueryAll = false;
          }
        })
        .catch(error => {
          this.dialogNoti.isShow = true;
          this.overlayProcess = false;
          this.valueProcess = 0;
          this.isCancelQueryAll = false;
          this.isFinishQueryAll = false;
          console.log("***error: " + error.message);
          console.log("***error code: " + error);
          return;
        });
    },

    async saveUpdatePrice(item) {
      var dataInput = {};

      dataInput["product_sku"] = item.product_sku;
      dataInput["origin_price"] = item.origin_price.replace(/,/g, "");
      var priceNumber = item.price.replace(/,/g, "");
      dataInput["price"] = priceNumber;
      var currentPriceNumber = item.current_price.replace(/,/g, "");
      dataInput["current_price"] = currentPriceNumber;
      dataInput["agency_sku"] = this.skuSelect;

      var index = this.desserts.findIndex((element, index) => {
        if (element.product_sku === item.product_sku) {
          return true;
        }
      });

      console.log("***update price at index: : " + index);
      this.overlay = true;

      await this.$axios
        .post("agency-price/profit", dataInput)
        .then(response => {
          this.overlay = false;

          this.desserts[index].percent_profit = this.formatNumber(
            Number(response.data.data.percent_profit).toFixed(2)
          );
          this.desserts[index].price = this.formatNumber(Number(priceNumber));
          this.desserts[index].current_price = this.formatNumber(
            Number(currentPriceNumber)
          );
          this.desserts[index].current_percent_profit = this.formatNumber(
            Number(response.data.data.current_percent_profit).toFixed(2)
          );
          this.desserts[index].warning = response.data.data.warning;
          this.desserts[index].currentWarning =
            response.data.data.currentWarning;
        })
        .catch(error => {
          this.overlay = false;
          this.dialogNoti.isShow = true;

          console.log("***error: " + error.message);
          console.log("***error code: " + error);
        });
    },
    async saveUpdateProfit(item) {
      var dataInput = {};

      dataInput["product_sku"] = item.product_sku;
      dataInput["origin_price"] = item.origin_price.replace(/,/g, "");
      dataInput["percent_profit"] = item.percent_profit.replace(/,/g, "");
      var currentPriceNumber = item.current_price.replace(/,/g, "");
      dataInput["current_price"] = currentPriceNumber;
      dataInput["agency_sku"] = this.skuSelect;

      var index = this.desserts.findIndex((element, index) => {
        if (element.product_sku === item.product_sku) {
          return true;
        }
      });

      console.log("***update price at index: : " + index);
      this.overlay = true;

      await this.$axios
        .post("agency-price", dataInput)
        .then(response => {
          this.overlay = false;
          var price = this.formatNumber(
            Number(response.data.data.price).toFixed(3)
          );

          this.desserts[index].price = price;
          this.desserts[index].warning = response.data.data.warning;
          this.desserts[index].currentWarning =
            response.data.data.currentWarning;
        })
        .catch(error => {
          this.overlay = false;
          this.dialogNoti.isShow = true;

          console.log("***error: " + error.message);
          console.log("***error code: " + error);
        });
    },
    cancel() {
      this.snack.isShow = true;
      this.showSnack("error", "Chưa cập nhật");
    },
    close() {
      console.log("Closed");
    },
    showSnack(color, content) {
      this.snack.isShow = true;
      this.snack.snackColor = color;
      this.snack.snackText = content;
    },
    formatNumber(num) {
      return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1,");
    },
    getColor(status) {
      if (status == "Warning") return "red";
      else return "green";
    }
  }
};
</script>
