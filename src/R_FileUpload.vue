<template>
  <label class="btn btn-default">
    <button
      class="btn btn-light-primary shadow mx-2 mb-5 mt-5"
      @click="launchFilePicker"
    >
      Upload A1 Certificate
      <input
        type="file"
        @change="selectFile"
        ref="file"
        placeholder="upload file"
        style="display: none"
      />
    </button>
  </label>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import useUserService from "@/r_services/RService.js";
import axios from "axios";
import Swal from "sweetalert2/dist/sweetalert2.min.js";

export default defineComponent({
  name: "FileUpload",
  props: {
    tripid: Number,
  },
  data: () => ({ file: null }),
  created() {
    // this.$emit("loadFiles")
    this.$emit("hello");
  },
  methods: {
    launchFilePicker() {
      this.$refs.file.click();
    },
    selectFile() {
      this.file = this.$refs.file.files[0];
      const formData = new FormData();
      formData.append("file", this.$refs.file.files[0]);
      const headers = { "Content-Type": "multipart/form-data" };
      axios
        .post(`https://dashboard.rhome.world/api/file_upload/${this.tripid}`, formData, {
          headers,
        })
        .then((res) => {
          if ("error" in res?.data) {
            Swal.fire({
              text: res?.data["error"],
              icon: "error",
              buttonsStyling: false,
              confirmButtonText: "Ok.",
              customClass: {
                confirmButton: "btn fw-bold btn-light-primary",
              },
            });
          } else {
            Swal.fire({
              text: res.data["success"],
              icon: "success",
              buttonsStyling: false,
              confirmButtonText: "Ok",
              customClass: {
                confirmButton: "btn fw-bold btn-light-primary",
              },
            });
          }
          this.$emit("hello");
          this.$refs.file.value = null;
        });
      // useUserService.uploadFiles(formData, this.tripid).then((data) => {
      //   console.log(data);
      // });
    },
  },
});
</script>
<style></style>
