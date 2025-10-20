<template>
  <div class="animated fadeIn">
    <b-row>
      <b-col sm="6">
        <b-form-group
          label="File input"
          label-for="fileInput"
          :label-cols="3"
          :horizontal="true"
        >
          <input
            type="file"
            id="file"
            ref="file"
            v-on:change="handleFileUpload()"
          />
        </b-form-group>
      </b-col>
    </b-row>
    <b-col sm="6">
      <b-button
        type="submit"
        size="sm"
        variant="primary"
        v-on:click="submitFile()"
        ><i class="fa fa-dot-circle-o"></i> Submit</b-button
      >
    </b-col>
  </div>
</template>

<script>
export default {
  data() {
    return {
      file: ""
    };
  },
  methods: {
    handleFileUpload() {
      this.file = this.$refs.file.files[0];
      //debugger
      console.log("***file: " + this.file);
    },
    async submitFile() {
      let formData = new FormData();
      formData.append("file", this.file);

      await this.$axios
        .post("/import/product", formData, {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        })
        .then(function() {
          console.log("SUCCESS!!");
        })
        .catch(function() {
          console.log("FAILURE!!");
        });
    }
  }
};
</script>
