<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        <h2 class="fs-2x text-center fw-bolder mb-10">Import Data</h2>

        <div class="card card-custom card-stretch">
          <div class="card-header">
            <div class="card-title">
              <h3 class="card-label">Upload</h3>
            </div>
          </div>
          <div class="card-body mx-auto">       
            <FileUploader />
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";
import FileUploader from "@/components/FileUploader.vue";

export default defineComponent({
  name: "import-data",
  components: {
    FileUploader
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Import Data", []);
    });

    return {
      getIllustrationsPath
    };
  },
});
</script>
