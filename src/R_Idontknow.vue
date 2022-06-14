<template>
  <div class="card">
    <div class="card-body">
      <!--begin::Stepper-->
      <div class="stepper stepper-pills" id="kt_stepper_example_basic">
        <!--begin::Nav-->
        <div class="stepper-nav flex-left flex-wrap mb-10" style="display: none">
          <div class="stepper-item mx-2 my-4 current" data-kt-stepper-element="nav"></div>
          <div class="stepper-item mx-2 my-4" data-kt-stepper-element="nav"></div>
          <div class="stepper-item mx-2 my-4" data-kt-stepper-element="nav"></div>
          <div class="stepper-item mx-2 my-4" data-kt-stepper-element="nav"></div>
        </div>
        <!--end::Nav-->
        <div class="d-flex flex-column flex-center flex-column-fluid p-10">
          <h1 class="fw-bold mb-10" style="color: rgb(163, 163, 199);"> This feature is coming soon. </h1>
        </div>
      </div>
      <!--end::Stepper-->
    </div>
  </div>
</template>

<script lang="js">
import useUserService from "@/r_services/RService.js";
import { defineComponent, onMounted } from "vue";
export default defineComponent({
  name: "i_dont_know",
  mounted() {
    useUserService.updateCounter();
  }, 
});
</script>