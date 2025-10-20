<template>
  <div class="animated fadeIn">
    <v-app>
      <b-row>
        <b-col sm="12">
          <v-data-table
            fixed-header
            height="400px"
            :headers="headers"
            :items="desserts"
            :items-per-page="itemsPerPage"
            :loading="isLoading"
            hide-default-footer
            class="elevation-1"
            loading-text="Đang tải dữ liệu... Vui lòng đợi"
          >
            <template v-slot:top>
              <v-toolbar flat>
                <v-toolbar-title
                  >Nhập thông số cho nhóm khách hàng</v-toolbar-title
                >
                <v-spacer></v-spacer>
                <v-dialog v-model="dialog" max-width="500px">
                  <template v-slot:activator="{ on, attrs }">
                    <v-btn
                      small
                      v-bind="attrs"
                      v-on="on"
                      class="mx-2"
                      fab
                      dark
                      color="primary"
                    >
                      <v-icon>
                        mdi-plus
                      </v-icon>
                    </v-btn>
                    <download-excel
                      class="btn btn-default "
                      :data="desserts"
                      :fields="json_fields"
                      worksheet="Thông Số Nhóm KH"
                      name="thong-so-nhom-khach-hang.xls"
                    >
                      <v-btn small class="mx-2" fab dark color="success">
                        <v-icon>
                          mdi-format-list-bulleted-square
                        </v-icon>
                      </v-btn>
                    </download-excel>
                  </template>
                  <v-card>
                    <v-card-title>
                      <span class="headline">{{ formTitle }}</span>
                    </v-card-title>

                    <v-card-text>
                      <v-container>
                        <v-row>
                          <v-col cols="12" sm="6" md="4">
                            <v-form v-model="checkValid.sku">
                              <v-text-field
                                v-model="editedItem.sku"
                                :rules="[
                                  value => !!value || 'Không được để trống'
                                ]"
                                label="Mã nhóm KH"
                              ></v-text-field>
                            </v-form>
                          </v-col>
                          <v-col cols="12" sm="6" md="4">
                            <v-text-field
                              v-model="editedItem.name"
                              label="Tên nhóm KH"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="12" sm="6" md="4">
                            <v-form v-model="checkValid.discountRate">
                              <v-text-field
                                v-model="editedItem.discountRate"
                                :rules="[
                                  value => !!value || 'Không được để trống',
                                  value =>
                                    !/[a-zA-Z]/.test(value) ||
                                    'Chỉ được nhập số',
                                  value => Number(value) > 0 || 'Phải lớn hơn 0'
                                ]"
                                inputmode="numeric"
                                label="Tỷ lệ chiết khấu (%)"
                              ></v-text-field>
                            </v-form>
                          </v-col>
                          <v-col cols="12" sm="6" md="4">
                            <v-form v-model="checkValid.customerCost">
                              <v-text-field
                                v-model="editedItem.customerCost"
                                :rules="[
                                  value => !!value || 'Không được để trống',
                                  value =>
                                    !/[a-zA-Z]/.test(value) ||
                                    'Chỉ được nhập số',
                                  value => Number(value) > 0 || 'Phải lớn hơn 0'
                                ]"
                                inputmode="numeric"
                                label="Chi phí KH(%)"
                              ></v-text-field>
                            </v-form>
                          </v-col>
                          <v-col cols="12" sm="6" md="4">
                            <v-form v-model="checkValid.minProfit">
                              <v-text-field
                                v-model="editedItem.minProfit"
                                :rules="[
                                  value => !!value || 'Không được để trống',
                                  value =>
                                    !/[a-zA-Z]/.test(value) ||
                                    'Chỉ được nhập số',
                                  value => Number(value) > 0 || 'Phải lớn hơn 0'
                                ]"
                                inputmode="numeric"
                                label="Lợi nhuận tối thiểu"
                              ></v-text-field>
                            </v-form>
                          </v-col>
                          <v-col cols="12" sm="6" md="4">
                            <v-form v-model="checkValid.desiredProfit">
                              <v-text-field
                                v-model="editedItem.desiredProfit"
                                :rules="[
                                  value => !!value || 'Không được để trống',
                                  value =>
                                    !/[a-zA-Z]/.test(value) ||
                                    'Chỉ được nhập số',
                                  value => Number(value) > 0 || 'Phải lớn hơn 0'
                                ]"
                                inputmode="numeric"
                                label="Lợi nhuận mong muốn"
                              ></v-text-field>
                            </v-form>
                          </v-col>
                        </v-row>
                      </v-container>
                    </v-card-text>

                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn color="blue darken-1" text @click="close">
                        Cancel
                      </v-btn>
                      <v-btn color="blue darken-1" text @click="save">
                        Save
                      </v-btn>
                    </v-card-actions>
                  </v-card>
                </v-dialog>
                <v-dialog persistent v-model="dialogDelete" max-width="550px">
                  <v-card>
                    <v-card-title class="headline"
                      >Bạn có muốn xoá nhóm khách hàng không ?</v-card-title
                    >
                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn :disabled="diableCancelDelete" color="blue darken-1" text @click="closeDelete"
                        >Huỷ</v-btn
                      >
                      <v-btn
                        :loading="loadingDelete"
                        :disabled="loadingDelete"
                        color="blue darken-np1"
                        text
                        @click="deleteValue"
                        >OK</v-btn
                      >
                      <v-spacer></v-spacer>
                    </v-card-actions>
                  </v-card>
                </v-dialog>
              </v-toolbar>
            </template>
            <template v-slot:[`item.action`]="{ item }">
              <v-icon small class="mr-2" @click="editItem(item)">
                mdi-pencil
              </v-icon>
              <v-icon small @click="deleteItem(item)">
                mdi-delete
              </v-icon>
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
            @click="updateValue"
          >
            Lưu
            <v-icon right dark>
              mdi-cloud-upload
            </v-icon>
          </v-btn>
        </b-col>
      </b-row>
      <v-snackbar v-model="snack" :timeout="3000" :color="snackColor">
        {{ snackText }}

        <template v-slot:action="{ attrs }">
          <v-btn v-bind="attrs" text @click="snack = false">
            Close
          </v-btn>
        </template>
      </v-snackbar>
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
    checkValid: {
      sku: true,
      discountRate: true,
      customerCost: true,
      minProfit: true,
      desiredProfit: true
    },
    page: 1,
    pageCount: 1,
    itemsPerPage: 1000,
    dialog: false,
    dialogDelete: false,
    isLoading: false,

    snack: false,
    snackColor: "",
    snackText: "",
    diableCancelDelete: false,
    loadingDelete: false,
    loadingUpdate: false, // for button loading

    dialogNoti: {
      dialog: false,
      bg: "#f86c6b",
      cl: "#fff",
      title: "Lỗi !!!",
      content: "Có lỗi trong quá trình xử lý, vui lòng thử lại."
    },

    json_fields: {
      "Mã nhóm khách hàng": "sku",
      "Tên nhóm khách hàng": "name",
      "Chi phí hoá đơn(%)": "discountRate",
      "Chi phí khách hàng(%)": "customerCost",
      "Lợi nhuận tối thiểu": "minProfit",
      "Lợi nhuận mong muốn": "desiredProfit"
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
      {
        text: "Mã nhóm Khách hàng",
        value: "sku",
        class: "headers_bg"
      },
      {
        text: "Tên nhóm KH",
        value: "name",

        class: "headers_bg"
      },
      {
        text: "Chi phí hoá đơn(%)",
        value: "discountRate",
        class: "headers_bg"
      },
      {
        text: "Chi phí khách hàng(%)",
        value: "customerCost",

        class: "headers_bg"
      },
      {
        text: "Lợi nhuận tối thiểu",
        value: "minProfit",
        class: "headers_bg"
      },
      {
        text: "Lợi nhuận mong muốn",
        value: "desiredProfit",
        class: "headers_bg"
      },
      {
        text: "Xoá/Sửa",
        value: "action",
        sortable: false,
        class: "headers_bg"
      }
    ],
    dataForm: {
      limit: 100,
      paging: 1,
      page: 1,
      sort: "name",
      direction: "asc"
    },

    desserts: [],
    editedIndex: -1,
    editedItem: {
      sku: "",
      name: "",
      discountRate: "",
      customerCost: "",
      minProfit: "",
      desiredProfit: ""
    },
    defaultItem: {
      sku: "",
      name: "",
      discountRate: "",
      customerCost: "",
      minProfit: "",
      desiredProfit: ""
    }
  }),

  computed: {
    formTitle() {
      return this.editedIndex === -1 ? "Thêm thông số" : "Sửa thông số";
    }
  },

  mounted() {
    this.fetch();
  },

  watch: {
    dialog(val) {
      val || this.close();
    },
    dialogDelete(val) {
      val || this.closeDelete();
    }
  },

  created() {
    // this.initialize();
    this.loading = false;
  },

  methods: {
    saveData() {
      this.snack = true;
      this.snackColor = "success";
      this.snackText = "Lưu dữ liệu thành công";
    },
    stopLoading() {
      this.isLoading = false;
    },
    startLoading() {
      this.isLoading = true;
    },
    async updateValue() {
      console.log("***updateValue");
      this.loadingUpdate = true;

      var arrayUpdate = this.desserts.map(item => {
        var data = {};
        // if (!data.customerSettingDtos) data.customerSettingDtos = {};
        data.sku = item.sku;
        data.name = item.name;
        data.discountRate = item.discountRate;
        data.customerCost = item.customerCost;
        data.minProfit = item.minProfit;
        data.desiredProfit = item.desiredProfit;
        return data;
      });

      await this.$axios
        .post("customer-setting/update-remove", {
          customerSettingDtos: arrayUpdate,
          skus: []
        })
        .then(response => {
          this.loadingUpdate = false;
          this.showSnack("success", "Cập nhật thành công.");
        })
        .catch(error => {
          this.loadingUpdate = false;
          this.dialogNoti.dialog = true;
        });
    },
    async deleteValue() {
      console.log("***deleteValue");
      this.loadingDelete = true;
      this.diableCancelDelete = true;

      await this.$axios
        .post("customer-setting/update-remove", {
          customerSettingDtos: [],
          skus: [this.desserts[this.editedIndex].sku]
        })
        .then(response => {
          this.loadingDelete = false;
          this.diableCancelDelete = false;
          this.desserts.splice(this.editedIndex, 1);
          this.closeDelete();
          this.showSnack("success", "Xoá thành công.");
        })
        .catch(error => {
          this.loadingDelete = false;
          this.diableCancelDelete = false
          this.dialogNoti.dialog = true;
        });
    },
    async fetch() {
      console.log("***fetch is click");
      this.isLoading = true;
      this.desserts = [];
      await this.$axios
        .get("customer-setting")
        .then(response => {
          this.isLoading = false;
          var proArray;
          this.desserts = response.data.data;
        })
        .catch(error => {
          console.log("***error: " + error.message);
          console.log("***error code: " + error);
        });
    },
    initialize() {},

    editItem(item) {
      this.editedIndex = this.desserts.indexOf(item);
      this.editedItem = Object.assign({}, item);
      this.dialog = true;
    },

    deleteItem(item) {
      this.editedIndex = this.desserts.indexOf(item);
      this.editedItem = Object.assign({}, item);
      this.dialogDelete = true;
    },
    close() {
      this.dialog = false;
      this.$nextTick(() => {
        this.editedItem = Object.assign({}, this.defaultItem);
        this.editedIndex = -1;
      });
    },

    closeDelete() {
      this.dialogDelete = false;
      this.$nextTick(() => {
        this.editedItem = Object.assign({}, this.defaultItem);
        this.editedIndex = -1;
      });
    },
    save() {
      if (
        this.checkValid.sku &&
        this.checkValid.discountRate &&
        this.checkValid.customerCost &&
        this.checkValid.minProfit &&
        this.checkValid.desiredProfit
      ) {
        if (this.editedIndex > -1) {
          Object.assign(this.desserts[this.editedIndex], this.editedItem);
        } else {
          this.desserts.push(this.editedItem);
        }
        this.close();
      }
    },
    showSnack(color, content) {
      this.snack = true;
      this.snackColor = color;
      this.snackText = content;
    }
  }
};
</script>
