<template>
    <div class="wrap-fileuploader">
        <form class="form" action="#" method="post">
            <div class="fv-row">
                <div class="dropzone" id="csv_fileiploader">
                    <div class="dz-message needsclick">
                        <i class="bi bi-file-earmark-arrow-up text-primary fs-3x"></i>

                        <div class="ms-4">
                            <h3 class="fs-5 fw-bolder text-gray-900 mb-1">Drop files here or click to upload.</h3>
                            <span class="fs-7 fw-bold text-gray-400">Upload up to 10 files</span>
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
        var myDropzone = new Dropzone("#csv_fileiploader", {
            url: "", // Set the url for your upload script location
            paramName: "file", // The name that will be used to transfer the file
            maxFiles: 10,
            maxFilesize: 10, // MB
            addRemoveLinks: true,
            acceptedFiles: '.csv',
            accept: function(file, done) {
                if (file.name == "wow.jpg") {
                    done("Naha, you don't.");
                } else {
                    done();
                }
            }
        });
    }
})
</script>
