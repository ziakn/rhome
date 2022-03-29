<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">
        <h2 class="fs-2x fw-bolder mb-10">Welcome to rhome!</h2>

        <p class="text-gray-400 fs-5 fw-bold mb-13">
          <span>You support remote work - we think this is awesome.</span>
        </p>

        <!--<button
          type="button"
          class="btn btn-primary er fs-6 px-8 py-4"
          data-bs-toggle="modal"
          :data-bs-target="`#${modalId}`"
        >
          {{ buttonText }}
        </button>-->
      </div>

      <div class="text-center px-5">
        <img src="/media/illustrations/dozzy-1/10.png" alt="" class="mw-100 mh-300px" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";

export default defineComponent({
  name: "getting-started",
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Getting Started", []);
    });

    return {
      getIllustrationsPath,
    };
  },
});
</script>
