<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        <h2 class="fs-2x text-center fw-bolder mb-10">Import Data</h2>

        <div class="card card-custom card-stretch">
          <div class="card-body w-sm-75 mx-auto text-center">
            <object data="csv_animated.svg" width="345"></object>
            <FileUploader />
            <div class="input-group my-5">
                <input id="clipboard_input" ref="clipboard_input" type="text" class="form-control" placeholder="" value="" />
                <button class="btn btn-light-primary" ref="clipboard_btn" data-clipboard-target="#clipboard_input">
                    Copy
                </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script lang="js">
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";
import FileUploader from "@/components/FileUploader.vue";
import useUserService from "@/r_services/RService.js";
import ClipboardJS from "clipboard";

export default defineComponent({
  name: "import-data",
  components: {
    FileUploader
  },
  mounted() {
    const target = this.$refs.clipboard_input;
    const button = this.$refs.clipboard_btn; 

    useUserService.getUser().then((data) => {
      if(data.type == 'company') {
        target.value = `https://dashboard.rhome.world/onboarding_employee/${data.name}`
      }
    })

    const clipboard = new ClipboardJS(button, {
        target: target,
        text: function() {
            return target.value;
        }
    });

    clipboard.on('success', function(e) {
        const currentLabel = button.innerHTML;

        if(button.innerHTML === 'Copied!'){
            return;
        }

        button.innerHTML = 'Copied!';

        setTimeout(function(){
            button.innerHTML = currentLabel;
        }, 3000)
    });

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
