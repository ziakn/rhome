<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        <h2 class="fs-2x text-center fw-bolder mb-10">{{$t("ImportData")}}</h2>

        <div class="card card-custom card-stretch">
          <div class="card-body w-sm-75 mx-auto text-center">
            <object data="csv_animated.svg" width="345"></object>
            <FileUploader :company-name="companyName" />
            <CopyToClipboard :company-name="companyName" />
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script lang="js">
import { defineComponent, onMounted, reactive, toRefs } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";
import FileUploader from "@/components/FileUploader.vue";
import CopyToClipboard from "@/components/CopyToClipboard.vue";
import useUserService from "@/r_services/RService.js";

export default defineComponent({
  name: "import-data",
  components: {
    FileUploader,
    CopyToClipboard
  },
  mounted() {
    useUserService.getUser().then((data) => {
        if(data.type == 'company') {
          this.companyName = data.name
        }
    })
  },
  setup() {
    const state = reactive({
      companyName: ""
    })

    onMounted(() => {
      setCurrentPageBreadcrumbs("Import Data", []);
    });

    return {
      getIllustrationsPath,
      ...toRefs(state)
    };
  },
});
</script>
