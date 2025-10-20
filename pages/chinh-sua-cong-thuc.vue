<template>
  <div class="animated fadeIn">
    <v-app>
      <b-card no-body>
        <b-card-header>
          <strong>Chỉnh sửa công thức</strong>
        </b-card-header>
        <b-card-body>
          <b-row class="text-center" align-h="center">
            <b-col m="6" align-v="center">
              <v-autocomplete
                v-if="!isLoadingProduct"
                v-model="currentProduct"
                @change="selectItem"
                dense
                clearable
                solo
                deletable-chips
                :items="items_sanpham"
              ></v-autocomplete>

                <v-progress-circular v-else
                  indeterminate
                  color="green"
                ></v-progress-circular>
            </b-col>
            <b-col sm="6">
              <v-file-input
                ref="fileInput"
                @change="selectFile"
                label="Import file công thức"
                accept=".xlsx, .xls, .xlsm, .xlt, .xlam, .xla, .xlw, .xlr"
                show-size
                outlined
                dense
              ></v-file-input>
            </b-col>
            <b-col md="auto">
              <v-btn
                :loading="loadingImport"
                :disabled="loadingImport"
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
          <b-row class="text-center" align-h="center">
            <b-col md="auto">
              <b-form-group label="Mã sản phẩm">
                <b-input-group>
                  <b-form-input
                    v-model="dataProduct.productCode"
                    disabled
                    class="text-center"
                    size="lg"
                  ></b-form-input>
                </b-input-group>
              </b-form-group>
            </b-col>
            <b-col sm="4">
              <b-form-group label="Tên sản phẩm">
                <b-input-group>
                  <b-form-input
                    v-model="dataProduct.productName"
                    class="text-center"
                    size="lg"
                  ></b-form-input>
                </b-input-group>
              </b-form-group>
            </b-col>
          </b-row>
        </b-card-body>
      </b-card>

      <b-card no-body>
        <b-card-header>
          <strong>Quy cách</strong>
        </b-card-header>
        <b-card-body>
          <b-row class="text-center" align-h="center">
            <b-col md="auto" align-self="end">
              <v-text-field
                v-model="drop.unit.unitValue"
                :rules="[rules.notNull, rules.onlyNumber, rules.notZero]"
                inputmode="numeric"
                dense
                label="Cỡ mẻ"
              ></v-text-field>
            </b-col>
            <b-col md="auto" align-self="start">
              <v-select
                dense
                v-model="drop.unit.selectValue"
                :items="drop.unit.unitList"
                color="primary"
                label="Đơn vị"
              ></v-select>
            </b-col>

            <b-col md="auto" align-self="end">
              <v-text-field
                v-model="drop.lo.unitLo"
                :rules="[rules.notNull, rules.onlyNumber, rules.notZero]"
                inputmode="numeric"
                dense
                label="Quy cách"
              ></v-text-field>
            </b-col>
            <b-col md="auto" align-self="start">
              <v-select
                dense
                v-model="drop.lo.selectValue"
                :items="drop.lo.loList"
                color="primary"
                label="Đơn vị"
              ></v-select>
            </b-col>
          </b-row>
        </b-card-body>
      </b-card>
      <b-row>
        <b-col lg="6">
          <v-data-table
            fixed-header
            height="300px"
            :headers="headers"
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
                <v-dialog v-model="dialogResource" persistent max-width="500px">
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
                  </template>
                  <v-card>
                    <v-card-title>
                      <span class="headline">{{ formResource }}</span>
                    </v-card-title>

                    <v-card-text>
                      <v-container>
                        <v-row>
                          <v-col md="auto">
                            <v-form v-model="checkValid.sku">
                              <v-text-field
                                v-model="editedItem.sku"
                                label="Mã nguyên liệu"
                                :rules="[rules.notNull]"
                              ></v-text-field>
                            </v-form>
                          </v-col>
                          <v-col md="auto">
                            <v-form v-model="checkValid.name">
                              <v-text-field
                                v-model="editedItem.name"
                                label="Tên nguyên liệu"
                                :rules="[rules.notNull]"
                              ></v-text-field>
                            </v-form>
                          </v-col>
                        </v-row>
                        <v-row>
                          <v-col md="auto">
                            <v-form v-model="checkValid.size">
                              <v-text-field
                                v-model="editedItem.size"
                                label="Số lượng"
                                :rules="[
                                  rules.notNull,
                                  rules.onlyNumber,
                                  rules.notZero
                                ]"
                              ></v-text-field>
                            </v-form>
                          </v-col>
                          <v-col md="auto" align-self="end">
                            <v-select
                              dense
                              v-model="editedItem.unit"
                              :items="drop.resource.unitList"
                              color="primary"
                              label="Đơn vị"
                            ></v-select>
                          </v-col>
                        </v-row>
                      </v-container>
                      <p v-show="!editedItem.isAuthentic" class="text-danger">
                        {{ editedItem.messageEr }}
                      </p>
                    </v-card-text>

                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn color="blue darken-1" text @click="close(1)">
                        Cancel
                      </v-btn>
                      <v-btn color="blue darken-1" text @click="save(1)">
                        Save
                      </v-btn>
                    </v-card-actions>
                  </v-card>
                </v-dialog>
                <v-dialog v-model="dialogDeleteResource" max-width="500px">
                  <v-card>
                    <v-card-title class="headline"
                      >Bạn có muốn xoá ?</v-card-title
                    >
                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn color="blue darken-1" text @click="closeDelete(1)"
                        >Cancel</v-btn
                      >
                      <v-btn
                        color="blue darken-np1"
                        text
                        @click="deleteItemConfirm(1)"
                        >OK</v-btn
                      >
                      <v-spacer></v-spacer>
                    </v-card-actions>
                  </v-card>
                </v-dialog>
                <v-dialog v-model="dialogConfirm" max-width="500px">
                  <v-card>
                    <v-card-title class="headline"
                      >Bạn có muốn sửa công thức ?</v-card-title
                    >
                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn
                        color="blue darken-1"
                        text
                        @click="dialogConfirm = false"
                        >Cancel</v-btn
                      >
                      <v-btn color="blue darken-np1" text @click="updateFormula"
                        >OK</v-btn
                      >
                      <v-spacer></v-spacer>
                    </v-card-actions>
                  </v-card>
                </v-dialog>
              </v-toolbar>
            </template>
            <template v-slot:[`item.actions`]="{ item }">
              <v-icon small class="mr-2" @click="editItem(item, 1)">
                mdi-pencil
              </v-icon>
              <v-icon small @click="deleteItem(item, 1)">
                mdi-delete
              </v-icon>
            </template>
          </v-data-table>
        </b-col>

        <b-col lg="6">
          <v-data-table
            fixed-header
            height="300px"
            :headers="headers"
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
                <v-dialog v-model="dialogPackging" persistent max-width="500px">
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
                      :data="packaging"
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
                  </template>
                  <v-card>
                    <v-card-title>
                      <span class="headline">{{ formPackging }}</span>
                    </v-card-title>

                    <v-card-text>
                      <v-container>
                        <v-row>
                          <v-col md="auto">
                            <v-form v-model="checkValid.sku">
                              <v-text-field
                                v-model="editedItem.sku"
                                label="Mã nguyên liệu"
                                :rules="[rules.notNull]"
                              ></v-text-field>
                            </v-form>
                          </v-col>
                          <v-col md="auto">
                            <v-form v-model="checkValid.name">
                              <v-text-field
                                v-model="editedItem.name"
                                label="Tên nguyên liệu"
                                :rules="[rules.notNull]"
                              ></v-text-field>
                            </v-form>
                          </v-col>
                        </v-row>
                        <v-row>
                          <v-col md="auto">
                            <v-form v-model="checkValid.size">
                              <v-text-field
                                v-model="editedItem.size"
                                label="Số lượng"
                                :rules="[
                                  rules.notNull,
                                  rules.onlyNumber,
                                  rules.notZero
                                ]"
                              ></v-text-field>
                            </v-form>
                          </v-col>
                          <v-col md="auto" align-self="end">
                            <v-select
                              dense
                              v-model="editedItem.unit"
                              :items="drop.packaging.unitList"
                              color="primary"
                              label="Đơn vị"
                            ></v-select>
                          </v-col>
                        </v-row>
                      </v-container>
                      <p v-show="!editedItem.isAuthentic" class="text-danger">
                        {{ editedItem.messageEr }}
                      </p>
                    </v-card-text>

                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn color="blue darken-1" text @click="close(2)">
                        Cancel
                      </v-btn>
                      <v-btn color="blue darken-1" text @click="save(2)">
                        Save
                      </v-btn>
                    </v-card-actions>
                  </v-card>
                </v-dialog>
                <v-dialog v-model="dialogDeletePackging" max-width="500px">
                  <v-card>
                    <v-card-title class="headline"
                      >Bạn có muốn xoá ?</v-card-title
                    >
                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn color="blue darken-1" text @click="closeDelete(2)"
                        >Cancel</v-btn
                      >
                      <v-btn
                        color="blue darken-np1"
                        text
                        @click="deleteItemConfirm(2)"
                        >OK</v-btn
                      >
                      <v-spacer></v-spacer>
                    </v-card-actions>
                  </v-card>
                </v-dialog>
              </v-toolbar>
            </template>
            <template v-slot:[`item.actions`]="{ item }">
              <v-icon small class="mr-2" @click="editItem(item, 2)">
                mdi-pencil
              </v-icon>
              <v-icon small @click="deleteItem(item, 2)">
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
            @click="goToUpdateFormula"
          >
            Chỉnh sửa công thức
            <v-icon right dark>
              mdi-cloud-upload
            </v-icon>
          </v-btn>
        </b-col>
        <b-col md="auto">
          <v-btn
            color="primary"
            class="ma-2 white--text"
            @click="goToAddNewFormula"
          >
            Tạo công thức mới
            <v-icon right dark>
              mdi-plus
            </v-icon>
          </v-btn>
        </b-col>
      </b-row>

      <v-dialog v-model="addNew.dialogAddNew" persistent max-width="300px">
        <v-card>
          <v-card-title>
            <span class="headline">Tạo công thức mới</span>
          </v-card-title>
          <v-card-text>
            <v-container>
              <v-row>
                <b-col md="auto">
                  <v-text-field
                    label="Mã sản phẩm"
                    v-model="addNew.formulaCode"
                  ></v-text-field>
                </b-col>
              </v-row>
              <v-row>
                <b-col md="auto">
                  <v-text-field
                    label="Tên sản phẩm"
                    v-model="addNew.formulaName"
                  ></v-text-field>
                </b-col>
              </v-row>
            </v-container>
            <p v-show="!addNew.isAuthentic" class="text-danger">
              {{ addNew.messageEr }}
            </p>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              :loading="loadingAddNew"
              :disabled="loadingAddNew"
              color="blue darken-1"
              text
              @click="addNew.dialogAddNew = false"
            >
              Huỷ
            </v-btn>
            <v-btn
              :loading="loadingAddNew"
              :disabled="loadingAddNew"
              color="blue darken-1"
              text
              @click="addNewFormula"
            >
              Lưu
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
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
    itemsPerPage: 500,

    dataForm: {
      limit: 1000,
      paging: 1,
      page: 1,
      sort: "name",
      direction: "asc"
    },

    checkValid: {
      name: true,
      sku: true,
      size: true
    },
    rules: {
      notNull: value => !!value || "Không được để trống",
      onlyNumber: value => !/[a-zA-Z]/.test(value) || "Chỉ được nhập số",
      notZero: value => Number(value) > 0 || "Phải lớn hơn 0"
    },

    dialogResource: false,
    dialogDeleteResource: false,
    dialogConfirm: false,
    isLoadingProduct: false,

    dialogPackging: false,
    dialogDeletePackging: false,
    isLoading: false,
    dialog: false,
    currentFile: undefined,

    resources: [],
    packaging: [],

    snack: { isShow: false, snackColor: "", snackText: "" },

    dialogNoti: {
      isShow: false,
      bg: "#f86c6b",
      cl: "#fff",
      title: "Lỗi !!!",
      content: "Có lỗi trong quá trình xử lý, vui lòng thử lại."
    },
    addNew: {
      formulaName: "",
      formulaCode: "",
      dialogAddNew: false,
      messageEr: "Mã công thức không được để trống",
      isAuthentic: true // flag to show error msg
    },
    drop: {
      unit: {
        unitValue: "0",
        selectValue: "kg",
        unitList: ["kg", "g", "l", "ml"]
      },
      lo: {
        unitLo: "0",
        selectValue: "kg",
        loList: ["kg", "g", "l", "ml"]
      },
      resource: {
        unitLo: "0",
        selectValue: "kg",
        unitList: ["kg", "g", "l", "ml"]
      },
      packaging: {
        unitLo: "0",
        selectValue: "kg",
        unitList: ["kg", "g", "l", "ml", "mét", "cái"]
      }
    },

    items_sanpham: [],
    currentProduct: "",

    loadingUpdate: false, // for button loading
    loadingAddNew: false, // for button loading
    loadingImport: false, // for button loading

    dataProduct: {
      productName: "",
      productCode: "",
      formulaBook: "",
      dateBook: ""
    },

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
    headers: [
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
      { text: "Đơn vị", value: "unit", class: "headers_bg" },
      {
        text: "Xoá/Sửa",
        value: "actions",
        sortable: false,
        class: "headers_bg"
      }
    ],
    editedIndex: -1,
    editedItem: {
      sku: "",
      name: "",
      size: "",
      unit: "kg",
      messageEr: "",
      isAuthentic: true // flag to show error msg
    },
    defaultItem: {
      sku: "",
      name: "",
      size: "",
      unit: "kg"
    }
  }),

  computed: {
    formResource() {
      return this.editedIndex === -1 ? "Thêm nguyên liệu" : "Sửa nguyên liệu";
    },
    formPackging() {
      return this.editedIndex === -1 ? "Thêm bao bì" : "Sửa bao bì";
    }
    // getListProduct() {
    //  return this.fetch();
    // }
  },

  mounted() {
    // this.getListProduct()
    // console.log("***mound");
    this.fetch();
  },

  watch: {
    dialogResource(val) {
      val || this.close(1);
    },
    dialogDeleteResource(val) {
      val || this.closeDelete(1);
    },
    dialogPackging(val) {
      val || this.close(2);
    },
    dialogDeletePackging(val) {
      val || this.closeDelete(2);
    }
  },

  created() {
    // this.initialize();
    this.loading = false;
  },

  methods: {
    selectItem() {
      if (this.currentProduct != undefined) {
        var arrayItem = this.currentProduct.split("\xa0\xa0|\xa0\xa0");
        console.log("current item: " + arrayItem[1].trim());
        this.getProduct("formula/" + arrayItem[1].trim(), arrayItem[0].trim());
      }
    },
    selectFile(file) {
      this.currentFile = file;
    },
    resetValue() {
      this.packaging = [];
      this.resources = [];

      this.dataProduct.productName = "";
      this.dataProduct.productCode = "";

      this.drop.unit.selectValue = "kg";
      this.drop.unit.unitValue = "0";

      this.drop.lo.selectValue = "kg";
      this.drop.lo.unitLo = "0";
    },
    async submitFile() {
      this.resetValue();
      if (this.currentFile == undefined) {
        this.showSnack("error", "Vui lòng chọn file");
        return;
      }
      let formData = new FormData();
      formData.append("file", this.currentFile);
      this.loadingImport = true;
      this.isLoading = true;
      await this.$axios
        .post("/import/formula", formData, {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        })
        .then(response => {
          this.loadingImport = false;
          this.isLoading = false;
          this.currentProduct = null;

          var templeteArray;

          this.dataProduct.productName =
            response.data.data.material["product-name"];
          this.dataProduct.productCode =
            response.data.data.material["product-sku"];

          this.dataProduct.formulaBook =
            response.data.data.material["formula-book"];
          this.dataProduct.dateBook = response.data.data.material["date-book"];

          this.drop.unit.selectValue =
            response.data.data.material["formula-unit"];
          this.drop.unit.unitValue =
            response.data.data.material["formula-size"];

          this.drop.lo.selectValue =
            response.data.data.material["formula-unit-per-one"];
          this.drop.lo.unitLo =
            response.data.data.material["formula-size-per-one"];

          templeteArray = response.data.data.material["formula-desc"].map(
            item => {
              var data = {};
              data["sku"] = item.sku;
              data["name"] = item.name;
              data["unit"] = item.unit;
              data["size"] = this.formatNumber(Number(item.size).toFixed(3));
              return data;
            }
          );
          this.resources = templeteArray;

          templeteArray = response.data.data.packaging["formula-desc"].map(
            item => {
              var data = {};
              data["sku"] = item.sku;
              data["name"] = item.name;
              data["unit"] = item.unit;
              data["size"] = this.formatNumber(Number(item.size).toFixed(0));
              return data;
            }
          );
          this.packaging = templeteArray;

          this.showSnack("success", "Import file thành công");
        })
        .catch(error => {
          console.log("***error: " + error.message);
          this.loadingImport = false;
          this.isLoading = false;
          this.dialogNoti.isShow = true;
        });  
    },

    getDataFormula() {
      var data = {};
      if (!data.material) data.material = {};
      data.material["product-name"] = this.dataProduct.productName;
      data.material["product-sku"] = this.dataProduct.productCode;
      data.material["formula-book"] = this.dataProduct.formulaBook;
      data.material["date-book"] = this.dataProduct.dateBook; 

      data.material["formula-unit"] = this.drop.unit.selectValue;
      data.material["formula-size"] = this.drop.unit.unitValue;

      data.material["formula-unit-per-one"] = this.drop.lo.selectValue;
      data.material["formula-size-per-one"] = this.drop.lo.unitLo;

      data.material["formula-desc"] = this.resources;

      if (!data.packaging) data.packaging = {};

      data.packaging["product-name"] = this.dataProduct.productName;
      data.packaging["product-sku"] = this.dataProduct.productCode;
      data.packaging["formula-book"] = this.dataProduct.formulaBook;
      data.packaging["date-book"] = this.dataProduct.dateBook;

      data.packaging["formula-unit"] = this.drop.unit.selectValue;
      data.packaging["formula-size"] = this.drop.unit.unitValue;

      data.packaging["formula-unit-per-one"] = this.drop.lo.selectValue;
      data.packaging["formula-size-per-one"] = this.drop.lo.unitLo;

      data.packaging["formula-desc"] = this.packaging;

      return data;
    },

    goToUpdateFormula() {
      if (this.drop.unit.unitValue == "" || this.drop.lo.unitLo == "") {
        this.showSnack("error", "Quy cách không được để trống");
      } else if (this.resources.length == 0 && this.packaging.length == 0) {
        this.showSnack("error", "Không có nội dung");
      } else {
        this.dialogConfirm = true;
      }
    },
    async updateFormula() {
      var data = this.getDataFormula();
      this.dialogConfirm = false;
      this.loadingUpdate = true;

      await this.$axios
        .put("formula", data)
        .then(response => {
          this.loadingUpdate = false;

          if (response.data.data == "Success") {
            this.showSnack("success", "Cập nhật công thức thành công.");
          } else {
            this.dialogNoti.isShow = true;
            this.dialogNoti.content = "Mã công thức không tồn tại";
          }
        })
        .catch(error => {
          console.log("***error: " + error.message);
          console.log("***error code: " + error);
          this.loadingUpdate = false;
          this.dialogNoti.isShow = true;
        });
    },

    goToAddNewFormula() {
      if (this.drop.unit.unitValue == "" || this.drop.lo.unitLo == "") {
        this.showSnack("error", "Quy cách không được để trống");
      } else if (this.resources.length == 0 && this.packaging.length == 0) {
        this.showSnack("error", "Không có nội dung");
      } else {
        this.addNew.dialogAddNew = true;
      }
    },

    async addNewFormula() {
      console.log("***add new formula");
      if (this.resources == [] && this.packaging == []) {
        this.dialogNoti.isShow = true;
        this.dialogNoti.content = "Không có nội dung";
        return;
      }

      if (this.addNew.formulaName === "") {
        this.addNew.isAuthentic = false;
        this.addNew.messageEr = "Tên công thức không được để trống";
        return;
      } else if (this.addNew.formulaCode === "") {
        this.addNew.isAuthentic = false;
        this.addNew.messageEr = "Mã công thức không được để trống";
        return;
      }

      this.addNew.isAuthentic = true;

      var data = this.getDataFormula();
      data.material["product-name"] = this.addNew.formulaName;
      data.material["product-sku"] = this.addNew.formulaCode;

      data.packaging["product-name"] = this.addNew.formulaName;
      data.packaging["product-sku"] = this.addNew.formulaCode;

      this.loadingAddNew = true;

      await this.$axios
        .post("formula", data)
        .then(response => {
          this.loadingAddNew = false;
          if (response.data.data == "Success") {
            console.log("***add new success");
            this.addNew.dialogAddNew = false;
            this.dataProduct.productName = this.addNew.formulaName;
            this.dataProduct.productCode = this.addNew.formulaCode;
            this.showSnack("success", "Tạo công thức thành công.");
          } else {
            console.log("***add new error");
            this.dialogNoti.isShow = true;
            this.dialogNoti.content = "Mã sản phẩm đã tồn tại";
          }
        })
        .catch(error => {
          console.log("***error: " + error.message);
          console.log("***error code: " + error);
          this.dialogAddNew = false;
          this.dialogNoti.isShow = true;
        });
    },

    async fetch() {
      console.log("***fetch is click");
      this.isLoadingProduct = true;
      // this.desserts = [];
      await this.$axios
        .get("product", { params: this.dataForm })
        .then(response => {
          // console.log("***fetch is finish total: " + response.data.total);
          this.isLoadingProduct = false;
          var proArray;
          //  this.desserts = response.data.data;
          // //  debugger
          // var product;
          this.items_sanpham = response.data.data.map(product => {
            return (
              product.name +
              "\xa0\xa0|\xa0\xa0" +
              product.sku +
              "\xa0\xa0|\xa0\xa0" +
              product.packingType +
              "\xa0\xa0|\xa0\xa0" +
              product.group
            );
          });

        })
        .catch(error => {
          this.isLoadingProduct = false;
          this.loadingImport = false;
          this.isLoading = false;
          console.log("***error: " + error.message);
          console.log("***error code: " + error);
        });
    },

    async getProduct(patch, nameProduct) {
      console.log("***get product");
      this.resetValue();
      this.isLoading = true;
      await this.$axios
        .get(patch)
        .then(response => {
          this.isLoading = false;

          var templeteArray;

          this.dataProduct.productName = nameProduct;
          this.dataProduct.productCode =
            response.data.data.material["product-sku"];

          this.dataProduct.formulaBook =
            response.data.data.material["formula-book"];
          this.dataProduct.dateBook = response.data.data.material["date-book"];

          this.drop.unit.selectValue =
            response.data.data.material["formula-unit"];
          this.drop.unit.unitValue =
            response.data.data.material["formula-size"];

          this.drop.lo.selectValue =
            response.data.data.material["formula-unit-per-one"];
          this.drop.lo.unitLo =
            response.data.data.material["formula-size-per-one"];

          templeteArray = response.data.data.material["formula-desc"].map(
            item => {
              var data = {};
              data["sku"] = item.sku;
              data["name"] = item.name;
              data["unit"] = item.unit;
              data["size"] = this.formatNumber(Number(item.size).toFixed(3));
              return data;
            }
          );
          this.resources = templeteArray;

          templeteArray = response.data.data.packaging["formula-desc"].map(
            item => {
              var data = {};
              data["sku"] = item.sku;
              data["name"] = item.name;
              data["unit"] = item.unit;
              data["size"] = this.formatNumber(Number(item.size).toFixed(0));
              return data;
            }
          );
          this.packaging = templeteArray;
        })
        .catch(error => {
          console.log("***error: " + error.message);
          console.log("***error code: " + error);
          this.isLoading = false;
          this.dialogNoti.isShow = true;
        });
    },

    editItem(item, type) {
      console.log("***edit");
      if (type == 1) {
        console.log("***edit 1");
        this.editedIndex = this.resources.indexOf(item);
        this.editedItem = Object.assign({}, item);
        this.dialogResource = true;
      } else {
        console.log("***edit 2");
        this.editedIndex = this.packaging.indexOf(item);
        this.editedItem = Object.assign({}, item);
        this.dialogPackging = true;
      }
    },

    deleteItem(item, type) {
      if (type == 1) {
        this.editedIndex = this.resources.indexOf(item);
        this.editedItem = Object.assign({}, item);
        this.dialogDeleteResource = true;
      } else {
        this.editedIndex = this.packaging.indexOf(item);
        this.editedItem = Object.assign({}, item);
        this.dialogDeletePackging = true;
      }
    },

    deleteItemConfirm(type) {
      if (type == 1) {
        this.resources.splice(this.editedIndex, 1);
      } else {
        this.packaging.splice(this.editedIndex, 1);
      }
      this.closeDelete(type);
    },

    close(type) {
      console.log("***close");
      if (type == 1) {
        this.dialogResource = false;
        this.$nextTick(() => {
          this.editedItem = Object.assign({}, this.defaultItem);
          this.editedIndex = -1;
        });
      } else {
        this.dialogPackging = false;
        this.$nextTick(() => {
          this.editedItem = Object.assign({}, this.defaultItem);
          this.editedIndex = -1;
        });
      }
    },

    closeDelete(type) {
      if (type == 1) {
        this.dialogDeleteResource = false;
        this.$nextTick(() => {
          this.editedItem = Object.assign({}, this.defaultItem);
          this.editedIndex = -1;
        });
      } else {
        this.dialogDeletePackging = false;
        this.$nextTick(() => {
          this.editedItem = Object.assign({}, this.defaultItem);
          this.editedIndex = -1;
        });
      }
    },

    save(type) {
      console.log("***save click");
      if (this.checkValid.sku && this.checkValid.name && this.checkValid.size) {
        console.log("***authentic true");
        if (type == 1) {
          console.log("***save 1");
          if (this.editedIndex > -1) {
            Object.assign(this.resources[this.editedIndex], this.editedItem);
          } else {
            this.resources.push(this.editedItem);
          }
        } else {
          console.log("***save 2");
          if (this.editedIndex > -1) {
            Object.assign(this.packaging[this.editedIndex], this.editedItem);
          } else {
            this.packaging.push(this.editedItem);
          }
        }
        this.close(type);
      } else {
        console.log("***authentic false");
        this.editedItem.isAuthentic = false;
        this.editedItem.messageEr = "* Lỗi: Định dạng không đúng";
      }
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
