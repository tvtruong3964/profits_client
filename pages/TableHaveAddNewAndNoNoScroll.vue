<template>
  <v-app>
    <b-col sm="12">
      <b-button v-on:click="fetch" variant="primary" class="px-4"
        >Query</b-button
      >
    </b-col>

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
      <template v-slot:top>
        <v-toolbar flat>
          <v-toolbar-title>Danh Mục Sản Phẩm</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-dialog v-model="dialog" max-width="500px">
            <template v-slot:activator="{ on, attrs }">
              <v-btn color="primary" dark class="mb-2" v-bind="attrs" v-on="on">
                Thêm mới
              </v-btn>
              <download-excel
                class="btn btn-default "
                :data="desserts"
                :fields="json_fields"
                worksheet="Danh mục"
                name="danh_muc_san_pham.xls"
              >
                <v-btn color="#4dbd74" dark class="mb-2">
                  Xuất Excel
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
                      <v-text-field
                        v-model="editedItem.sku"
                        label="Mã sản phẩm"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6" md="4">
                      <v-text-field
                        v-model="editedItem.name"
                        label="Tên sản phẩm"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6" md="4">
                      <v-text-field
                        v-model="editedItem.packingType"
                        label="Quy cách"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6" md="4">
                      <v-text-field
                        v-model="editedItem.unit"
                        label="Loại"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6" md="4">
                      <v-text-field
                        v-model="editedItem.group"
                        label="Nhóm"
                      ></v-text-field>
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
          <v-dialog v-model="dialogDelete" max-width="500px">
            <v-card>
              <v-card-title class="headline"
                >Are you sure you want to delete this item?</v-card-title
              >
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="blue darken-1" text @click="closeDelete"
                  >Cancel</v-btn
                >
                <v-btn color="blue darken-np1" text @click="deleteItemConfirm"
                  >OK</v-btn
                >
                <v-spacer></v-spacer>
              </v-card-actions>
            </v-card>
          </v-dialog>
        </v-toolbar>
      </template>
      <template v-slot:item.actions="{ item }">
        <v-icon small class="mr-2" @click="editItem(item)">
          mdi-pencil
        </v-icon>
        <v-icon small @click="deleteItem(item)">
          mdi-delete
        </v-icon>
      </template>
    </v-data-table>
  </v-app>
</template>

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
    isLoading: false,
    json_fields: {
      "Mã sản phẩm": "sku",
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
    headers: [
      { text: "Mã sản phẩm", value: "sku" },
      { text: "Tên sản phẩm", value: "name", sortable: false },
      { text: "Quy cách", value: "packingType", sortable: false },
      { text: "Loại", value: "unit", sortable: false },
      { text: "Nhóm", value: "group", sortable: false },
      { text: "Actions", value: "actions", sortable: false }
    ],
    dataForm: {
      limit: 50,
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
      packingType: "",
      unit: "",
      group: ""
    },
    defaultItem: {
      sku: "",
      name: "",
      packingType: "",
      unit: "",
      group: ""
    }
  }),

  computed: {
    formTitle() {
      return this.editedIndex === -1 ? "Thêm nguyên liệu" : "Sửa nguyên liệu";
    }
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
    stopLoading() {
      this.isLoading = false;
    },
    startLoading() {
      this.isLoading = true;
    },
    async fetch() {
      console.log("***fetch is click");
      this.isLoading = true;
      this.desserts = [];
      await this.$axios
        .get("product", { params: this.dataForm })
        .then(response => {
          this.isLoading = false;
          var proArray;
          this.desserts = response.data.data;
          // //  debugger
          // var product;
          // for (product of this.items) {
          //   console.log("***name: " + product.name);
          // }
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

    deleteItemConfirm() {
      this.desserts.splice(this.editedIndex, 1);
      this.closeDelete();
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
      if (this.editedIndex > -1) {
        Object.assign(this.desserts[this.editedIndex], this.editedItem);
      } else {
        this.desserts.unshift(this.editedItem);
      }
      this.close();
    }
  }
};
</script>
