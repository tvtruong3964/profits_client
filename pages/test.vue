<template>
  <div id="app">
    <v-app id="inspire">
      <v-form>
        <v-container fluid>
          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="password"
                :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
                :rules="[rules.required, rules.min]"
                :type="show1 ? 'text' : 'password'"
                name="input-10-1"
                label="Normal with hint text"
                hint="At least 8 characters"
                counter
                @click:append="show1 = !show1"
              ></v-text-field>
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                :append-icon="show2 ? 'mdi-eye' : 'mdi-eye-off'"
                :rules="[rules.required, rules.min]"
                :type="show2 ? 'text' : 'password'"
                name="input-10-2"
                label="Visible"
                hint="At least 8 characters"
                value="wqfasds"
                class="input-group--focused"
                @click:append="show2 = !show2"
              ></v-text-field>
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                :append-icon="show3 ? 'mdi-eye' : 'mdi-eye-off'"
                :rules="[rules.required, rules.min]"
                :type="show3 ? 'text' : 'password'"
                name="input-10-2"
                label="Not visible"
                hint="At least 8 characters"
                value="wqfasds"
                class="input-group--focused"
                @click:append="show3 = !show3"
              ></v-text-field>
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                :append-icon="show4 ? 'mdi-eye' : 'mdi-eye-off'"
                :rules="[rules.min]"
                :type="show4 ? 'text' : 'password'"
                name="input-10-2"
                label="Error"
                hint="At least 8 characters"
                value="Pa"
                error

              ></v-text-field>
            </v-col>
          </v-row>
        </v-container>
      </v-form>
    </v-app>
  </div>
</template>

<script>
import cTable from "./Table.vue";
import { mapMutation } from "vuex";

export default {
  name: "tables",
  //auth: false, // for nuxt auth dont check this page
  components: { cTable },
  data() {
    return {
      show1: false,
      show2: true,
      show3: false,
      show4: false,
      password: "Password",
      rules: {
        required: value => !!value || "Required.",
        min: v => v.length >= 8 || "Min 8 characters",
        emailMatch: () => `The email and password you entered don't match`
      }
    };
  },
  mounted() {
    console.log("***Go to mounted");
  },
  methods: {
    async fetch() {
      console.log("***fetch is click");
      await this.$axios
        .get("product", { params: this.dataForm })
        .then(response => {
          var proArray;
          this.items = response.data.data;
          //  debugger
          var product;
          for (product of this.items) {
            console.log("***name: " + product.name);
          }
        })
        .catch(error => {
          console.log("***error: " + error.message);
          console.log("***error code: " + error);
          try {
            this.dataCheck.messageEr = error.response.data.errors;
          } catch (error) {
            this.dataCheck.messageEr = "*Có lỗi!, Vui lòng thử lại";
          }
          console.log("messageEr: " + this.dataCheck.messageEr);

          this.dataCheck.isCorrect = false;
        });
    },
    addTodo(text) {
      this.$store.commit("todos/add", text);
    }
  }
};
</script>
