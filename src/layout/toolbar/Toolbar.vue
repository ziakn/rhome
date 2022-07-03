<template>
  <!--begin::Toolbar-->
  <div class="toolbar py-5 py-lg-15" id="kt_toolbar">
    <!--begin::Container-->
    <div
      id="kt_toolbar_container"
      :class="{
        'container-fluid': toolbarWidthFluid,
        'container-xxl': !toolbarWidthFluid,
      }"
      class="d-flex flex-stack flex-wrap"
    >
      <!--begin::Page title-->
      <div class="page-title d-flex flex-column me-3">
        <!--begin::Title-->
        <h1 class="d-flex text-white fw-bolder my-1 fs-3">
          {{ title }}
        </h1>
        <!--end::Title-->

        <!--begin::Breadcrumb-->
        <ul
          v-if="breadcrumbs"
          class="breadcrumb breadcrumb-separatorless fw-bold fs-7 my-1"
        >
          <li class="breadcrumb-item text-white opacity-75">
            <router-link to="/dashboard" class="text-white"> {{$t("Home")}} </router-link>
          </li>
          <li class="breadcrumb-item text-white opacity-75">
            <span class="bullet bg-gray-200 w-5px h-2px"></span>
          </li>
          <template v-for="(item, index) in breadcrumbs" :key="index">
            <li v-if="item?.path" class="breadcrumb-item text-white opacity-75">
                <router-link :to="{path: item?.path }" class="text-white">  {{ $t(item?.title) }}</router-link>
            </li>
            <li v-else class="breadcrumb-item text-white opacity-75">
                <span class="text-white">{{ $t(item) }}</span>
            </li>
            <li class="breadcrumb-item text-white opacity-75">
              <span class="bullet bg-gray-200 w-5px h-2px"></span>
            </li>
          </template>
          <li class="breadcrumb-item text-white opacity-75">
            {{ $t(title) }}
          </li>
        </ul>
        <!--end::Breadcrumb-->
      </div>
      <!--end::Page title-->
 
  
      <!--begin::Actions-->
      <div class="d-flex align-items-center py-3 py-md-1">
      </div>
      <!--end::Actions-->

    <a @click="goBack" class="breadcrumb-item text-white btn btn-icon btn-info">
      <i class='fas fa-arrow-left' @click="goBack" style='font-size:18px!important;color:white;opacity:99%;'></i>
    </a>
    </div>
    <!--end::Container-->
  </div>
  <!--end::Toolbar-->
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { toolbarWidthFluid } from "@/core/helpers/config";

export default defineComponent({
  name: "KToolbar",
  props: {
    breadcrumbs: Array,
    title: String,
  },
  data () {
    return { 
   
    }
  },

  mounted () {
    this.path = this.$route.path;
  },
  setup() {
    return {
      toolbarWidthFluid,
      goBack() {
        this.$router.go(-1);
      }
    };
  },
});
</script>
