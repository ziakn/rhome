<template>
  <div class="wrap-fileuploader">
    <form class="form" method="post" enctype = "multipart/form-data">
      <div class="fv-row">
        <div class="dropzone" id="csv_fileuploader">
          <div class="dz-message needsclick">
            <i class="bi bi-file-earmark-arrow-up text-primary fs-3x"></i>

            <div class="ms-4">
              <h3 class="fs-5 fw-bolder text-gray-900 mb-1">{{$t("dropcsv")}}</h3>
            </div>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script lang="js">
import { defineComponent } from 'vue';
import useUserService from "@/r_services/RService.js";
import Dropzone from "dropzone";


export default defineComponent({
    name: "FileUploader",
    props: {
        companyName: String
    },
    mounted() {
        let that = this;
        new Dropzone("#csv_fileuploader", {
            url: useUserService.getIP() + "uploadcsv", // Set the url for your upload script location
            paramName: "file", // The name that will be used to transfer the file
            maxFiles: 1,
            maxFilesize: 10, // MB
            addRemoveLinks: true,
            acceptedFiles: '.csv',
            dictInvalidFileType: 'Only (.csv) files are accepted',
            withCredentials: true,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Cache-Control': null,
                'X-Requested-With': null,
            },
            sending: function(file, xhr, formData){
                formData.append('companyName', that.companyName)
            }
        });
    }
})
</script>

<style>
#csv_fileuploader {
    min-width: 340px;
}
</style>
