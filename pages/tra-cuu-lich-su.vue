<template>
  <div class="animated fadeIn">
    <v-app>
      <b-card no-body>
        <b-card-header>
          <strong></strong>
        </b-card-header>
        <b-card-body>
          <b-row class="text-center" align-h="center">
            <b-col md="auto" align-self="center">
              <b-form-checkbox
                v-model="enableDate"
                :plain="true"
                value="true"
                unchecked-value="false"
                @input="selectClick(enableDate)"
                >Tra cứu theo ngày</b-form-checkbox
              >
            </b-col>
            <b-col md="auto" align-self="center">
              <v-menu
                v-model="menu1"
                v-if="enableDate"
                :close-on-content-click="false"
                transition="scale-transition"
                offset-y
                max-width="290px"
                min-width="290px"
              >
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field
                    v-model="computedFromDateFormatted"
                    label="Từ ngày"
                    persistent-hint
                    prepend-icon="mdi-calendar"
                    readonly
                    v-bind="attrs"
                    v-on="on"
                  ></v-text-field>
                </template>
                <v-date-picker
                  v-model="fromDate"
                  no-title
                  @input="menu1 = false"
                ></v-date-picker>
              </v-menu>
              <v-menu v-else></v-menu>
            </b-col>
            <b-col md="auto">
              <v-menu
                v-model="menu2"
                :close-on-content-click="false"
                transition="scale-transition"
                offset-y
                max-width="290px"
                min-width="290px"
              >
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field
                    v-model="computedToDateFormatted"
                    label="Tới ngày"
                    persistent-hint
                    prepend-icon="mdi-calendar"
                    readonly
                    v-bind="attrs"
                    v-on="on"
                  ></v-text-field>
                </template>
                <v-date-picker
                  v-model="toDate"
                  no-title
                  @input="menu2 = false"
                ></v-date-picker>
              </v-menu>
            </b-col>
            <b-col md="auto" align-self="end">
              <v-text-field
                dense
                label="Tìm theo user"
                prepend-inner-icon="mdi-magnify"
              ></v-text-field>
            </b-col>
          </b-row>
        </b-card-body>
      </b-card>
      <b-row>
        <b-col sm="12">
          <v-data-table
            fixed-header
            :headers="headers"
            :items="desserts"
            sort-by="name"
            :page.sync="page"
            :items-per-page="itemsPerPage"
            :loading="isLoading"
            hide-default-footer
            class="elevation-1"
            @page-count="pageCount = $event"
            loading-text="Đang tải dữ liệu... Vui lòng đợi"
          >
            <template v-slot:top>
              <v-toolbar flat>
                <v-toolbar-title>Danh Mục Sản Phẩm</v-toolbar-title>
                <v-spacer></v-spacer>

                <download-excel
                  class="btn btn-default "
                  :data="desserts"
                  :fields="json_fields"
                  worksheet="Tính giá bán, lợi nhuận"
                  name="tra-cuu-san-pham.xls"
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
      <div class="text-center pt-2">
        <v-pagination v-model="page" :length="pageCount"></v-pagination>
      </div>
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
  data: vm => ({
    fromDate: new Date().toISOString().substr(0, 10),
    toDate: new Date().toISOString().substr(0, 10),
    dateFormatted: vm.formatDate(new Date().toISOString().substr(0, 10)),
    menu1: false,
    menu2: false,
    page: 1,
    pageCount: 0,
    itemsPerPage: 50,
    pagination: {},
    isLoading: false,
    enableDate: true,

    dataProduct: {
      gia_von: "8,000",
      loi_nhuan_toi_thieu: "10"
    },

    json_fields: {
      "Mã sản phẩm": "sku",
      "Tên sản phẩm": "name",
      "Quy cách": "packingType",
      "Giá đề nghị": "suggested_price",
      "Giá bán mong muốn": "desired_price",
      "% Lợi nhuận": "profit"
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
      { text: "Ngày", value: "date", class: "headers_bg" },
      {
        text: "Người dùng",
        value: "user",
        class: "headers_bg"
      },
      {
        text: "Thao tác",
        value: "action",
        class: "headers_bg"
      }
    ],
    dataForm: {
      limit: 50,
      paging: 1,
      page: 1,
      sort: "name",
      direction: "asc"
    },

    desserts: []
  }),

  created() {
    // this.initialize();
    this.loading = false;
  },
  mounted() {
    this.fetch();
  },
  computed: {
    computedFromDateFormatted() {
      return this.formatDate(this.fromDate);
    },
    computedToDateFormatted() {
      return this.formatDate(this.toDate);
    }
  },
  watch: {
    fromDate(val) {
      console.log("***from date: " + val);
      this.dateFormatted = this.formatDate(this.fromDate);
    },
    toDate(val) {
      console.log("***to date: " + val);
      this.dateFormatted = this.formatDate(this.toDate);
    }
  },

  methods: {
    formatDate(date) {
      if (!date) return null;
      const [year, month, day] = date.split("-");
      return `${day}/${month}/${year}`;
    },
    parseDate(date) {
      if (!date) return null;
      const [month, day, year] = date.split("/");
      return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    },
    selectClick(value) {
      console.log("***value select: " + value);
      console.log("*** enableDate: " + this.enableDate);
    },
    async fetch() {
      console.log("***fetch");
      this.isLoading = true;
      this.desserts = [];
      setTimeout(() => {
        {
          this.isLoading = false;
          this.desserts = nav.items_tracuuthaotac;
        }
      }, 1000);
    }
  }
};
</script>
