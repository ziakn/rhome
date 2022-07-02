<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        <h2 class="fs-2x text-center fw-bolder mb-10">{{$t("txt02")}}</h2>

        <p class="text-justify fs-5 mb-1 px-20">
              {{$t("txt03")}}


              <br>
              <br>

              {{$t("txt04")}}


              <br>
              <br>

              {{$t("txt05")}}

              <br>
              <br>

              {{$t("txt06")}}<span class="text-primary">julia@rhome.world</span> {{$t("or")}}
              <span class="text-primary">daniel@rhome.world</span>. {{$t("txt07")}}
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
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";

export default defineComponent({
  name: "about-us",
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("AboutUs", []);
    });

    return {
      getIllustrationsPath,
    };
  },
});
</script>
