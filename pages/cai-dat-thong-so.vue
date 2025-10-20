<template>
  <div class="animated fadeIn">
    <v-app>
      <b-card no-body>
        <b-card-header class="text-center">
          <strong>Cài đặt thông số chung</strong>
        </b-card-header>
        <b-card-body>
          <b-row class="text-center" align-h="center">
            <b-col md="auto" align-self="end">
              <v-form v-model="validValue">
                <v-text-field
                  v-model="generalValue"
                  align="right"
                  :rules="[
                    rules.notNull,
                    rules.onlyNumber,
                    rules.notZero
                  ]"
                  inputmode="numeric"
                  dense
                  label="Chi phí chung (%)"
                ></v-text-field>
              </v-form>
            </b-col>
            <b-col md="auto" align-self="start">
              <v-btn
                :loading="loadingUpdate"
                :disabled="loadingUpdate"
                color="success"
                class="ma-2 white--text"
                @click="updateValue"
              >
                Cập nhật
                <v-icon right dark>
                  mdi-cloud-upload
                </v-icon>
              </v-btn>
            </b-col>
          </b-row>
        </b-card-body>
      </b-card>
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

/* .centered-input  input {
  text-align: center;
} */
</style>

<script>
import Vue from "vue";

export default {
  data: () => ({
    generalValue: 0,
    loadingUpdate: false,
    validValue: true,

    rules: {
      notNull: value => !!value || "Không được để trống",
      onlyNumber: value => !/[a-zA-Z]/.test(value) || "Chỉ được nhập số",
      notZero: value => Number(value) > 0 || "Phải lớn hơn 0"
    },

    // for snack
    snack: false,
    snackColor: "",
    snackText: "",
    dialogNoti: {
      dialog: false,
      bg: "#f86c6b",
      cl: "#fff",
      title: "Lỗi !!!",
      content: "Có lỗi trong quá trình xử lý, vui lòng thử lại."
    }
  }),

  mounted() {
    this.fetch();
  },

  methods: {
    showSnack(color, content) {
      this.snack = true;
      this.snackColor = color;
      this.snackText = content;
    },

    async updateValue() {
      if (this.validValue) {
        this.loadingUpdate = true;
        await this.$axios
          .put("setting/3", { value: this.generalValue })
          .then(response => {
            this.loadingUpdate = false;
            this.showSnack("success", "Cập nhật thành công.");
          })
          .catch(error => {
            this.dialogNoti.dialog = true;
            console.log("***error: " + error.message);
            console.log("***error code: " + error);
          });
      }
    },

    async fetch() {
      console.log("***fetch is click");

      await this.$axios
        .get("setting")
        .then(response => {
          this.generalValue = response.data.data[0].value;
        })
        .catch(error => {
          console.log("***error: " + error.message);
          this.dialogNoti.dialog = true;
        });
    }
  }
};
</script>
