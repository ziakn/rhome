<template>
  <!--begin::Footer-->
  <div class="footer py-4 d-flex flex-lg-column" id="kt_footer">
    <!--begin::Container-->
    <div
      class="d-flex flex-column flex-md-row align-items-center justify-content-between"
      :class="{
        'container-fluid': footerWidthFluid,
        'container-xxl': !footerWidthFluid,
      }"
    >
      <!--begin::Copyright-->
      <div class="text-dark order-2 order-md-1">
        <span class="text-muted fw-bold me-1">2022 &copy;</span>
        <span class="text-gray-800 text-hover-primary">rhome</span>
      </div>
      <!--end::Copyright-->

      <!--begin::SocialLinks -->
      <div>
        <a href="https://www.linkedin.com/company/rhome/" target="_blank" class=" btn btn-icon btn-light-linkedin me-5">
          <i class="fab fa-linkedin fs-4"></i>
        </a>
        <a href="https://www.instagram.com/rhome.world/" target="_blank" class="btn btn-icon btn-light-instagram me-5">
          <i class="fab fa-instagram fs-4"></i>
        </a>
      </div>

      <!--end::SocialLinks -->

      <!--begin::Menu-->
      <ul class="menu menu-gray-600 menu-hover-primary fw-bold order-1">
        <li class="menu-item">
          <router-link to="/about" class="menu-link px-2">{{$t("about")}}</router-link>
        </li>

        <li class="menu-item">
          <router-link to="/about" class="menu-link px-2">{{$t("Support")}}</router-link>
        </li>
      </ul>
      <!--end::Menu-->
    </div>
    <!--end::Container-->
  </div>
  <!--end::Footer-->
</template>

<script lang="ts">
import { footerWidthFluid } from "@/core/helpers/config";
import { defineComponent } from "vue";

export default defineComponent({
  name: "KTFooter",
  setup() {
    return {
      footerWidthFluid,
    };
  },
});
</script>
