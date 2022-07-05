<template>
    <div class="wrap-fileuploader">
        <form class="form" method="post" enctype = "multipart/form-data">
            <div class="fv-row">
                <div class="dropzone" id="csv_fileuploader">
                    <div class="dz-message needsclick">
                        <i class="bi bi-file-earmark-arrow-up text-primary fs-3x"></i>

                        <div class="ms-4">
                            <h3 class="fs-5 fw-bolder text-gray-900 mb-1">Drop CSV file here or click to upload.</h3>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    </div>
</template>

<script lang="js">
import { defineComponent } from 'vue';
import Dropzone from "dropzone";

export default defineComponent({
    name: "FileUploader",
    mounted() {
        // const IP = "https://dashboard.rhome.world/api/";
        const IP = "http://127.0.0.1:5000/";

        var myDropzone = new Dropzone("#csv_fileuploader", {
            url: IP + "uploadcsv", // Set the url for your upload script location
            paramName: "file", // The name that will be used to transfer the file
            maxFiles: 1,
            maxFilesize: 10, // MB
            addRemoveLinks: true,
            acceptedFiles: '.csv',
            dictInvalidFileType: 'Only (.csv) files are accepted',
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Cache-Control': null,
                'X-Requested-With': null,
            },
            // accept: function(file, done) {
            //     console.log(file)
            //     // if (file.name == "rhome_csv.csv") {
            //     //     done();
            //     // } else {
            //     //     done("Not accepted");
            //     // }
            // }
        });
    }
})
</script>

<style>

    #csv_fileiploader {
        min-width: 340px;
    }

</style>