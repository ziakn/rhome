<template>
    <div class="wrap-fileuploader">
        <div 
            @dragenter.prevent="toggleActive" 
            @dragleave="toggleActive" 
            @dragover.prevent
            @drop.prevent="drop"
            :class="{ 'active-dropzone' : active }"
            class="fileupload"
        >
            <span>Drag and drop file</span>
            <span>OR</span>
            <label for="dropzoneFile" class="btn font-weight-bold btn-sm mt-4">Select File</label>
            <input type="file" @change="onFileSelected" id="dropzoneFile" class="selectfile" />
        </div>
        <button class="btn btn-primary font-weight-bold btn-sm mt-4">Upload CSV</button>
        <div class="selectedfiles">{{ selectedFile }}</div>
    </div>
</template>

<script lang="js">
import { defineComponent, ref } from 'vue';

export default defineComponent({
    name: "FileUploader",
    setup() {
        const active = ref(false);
        const selectedFile = ref("");

        const drop = (e) => {
            selectedFile.value = e.dataTransfer.files[0].name
            active.value = false
        }

        const toggleActive = () => {
            active.value = !active.value;
        }

        const onFileSelected = (e) => {
            console.log(e.target.files[0])
            selectedFile.value = e.target.files[0].name
        }

        return { 
            active, 
            toggleActive, 
            selectedFile, 
            onFileSelected, 
            drop 
        };
    }
})
</script>

<style lang="scss" scoped>
.wrap-fileuploader{
    width: 400px;
    height: 200px;
}
.fileupload {
    height: 200px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    row-gap: 16px;
    border: 2px dashed #41b883;
    background-color: #fff;
    transition: .3s ease all;

    &.active-dropzone {
        color: #fff;
        border-color: #fff;
        background-color: #41b883;

        label {
            background-color: #fff;
            color: #41b883;
        }
    }

    label {
        padding: 8px 12px;
        color: #fff;
        background-color: #41b883;
        transition: .3s ease all;
    }

    input {
        display: none;
    }
}
.selectedfiles {
    font-size: .8rem;
    line-height: 1.2;
    margin: 1rem 0;
}
</style>
