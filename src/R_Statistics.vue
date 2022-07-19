<template>

  <!--begin::List Widget 6-->
  <div class="card py-10 px-10" :class="widgetClasses">
    <!--begin::Header-->
    <div class="card-header border-0 flex-column">
      <h1 style="color:black;">{{$t("Statistics")}}</h1>
      <h3 class="card-title fw-bolder text-dark text-left">{{$t("txt105")}}</h3>

      <div class="card-toolbar">
      </div>
    </div>
    <!--end::Header-->

    <!--begin::Body-->
    <div class="row">
      <div class="col-7">
        <!--<div class="card-body pt-0">-->
        <template v-for="(item, index) in list" :key="index">
          <!--begin::Item-->
          <div
            :class="[
              'mb-7' && list.length - 1 !== index
            ]"
            class="d-flex align-items-center rounded p-5 mb-7 hoverable mb-5 border border-primary border-dashed"
          >
            <!--begin::Icon-->
            <span :class="`svg-icon-${item.color}`" class="svg-icon me-5">
              <span class="svg-icon svg-icon-1">
                <inline-svg src="media/icons/duotune/abstract/abs027.svg" />
              </span>
            </span>
            <!--end::Icon-->

            <!--begin::Title-->
            <div class="flex-grow-1 me-2">
              <a
                href="#"
                class="fw-bolder text-gray-800 text-hover-primary fs-6"
                >{{ item.country }}</a
              >

              <span class="text-muted fw-bold d-block">{{$t("TotalEmployees")}}: {{ item.employees }}</span>
              <span class="text-muted fw-bold d-block">{{$t("TotalDays")}}: {{ item.duration }}</span>
            </div>
            <!--end::Title-->

            <!--begin::Lable-->
            <span :class="`text-${item.color}`" class="fw-bolder py-1">{{
              item.number
            }}</span>
            <!--end::Lable-->
          </div>
          <!--end::Item-->
        </template>

        <p v-if="list.length == 0" class="mx-10">{{ $t("notriprequests") }}</p>
      </div>
      <div class="col-5">
        <h3 class="card-title fw-bolder text-dark text-left">{{$t("txt106")}}: {{ employees }}</h3>
        <template v-for="(item, index) in list" :key="index">
          <span class="fw-bold d-block">{{item.country}} ({{item.employees}})</span>
          <div class="progress" style="height: 20px;margin: 10px 0px;">
            <div class="progress-bar" role="progressbar" :style="`width:${(item.employees / employees * 100).toFixed(2)}%`">{{(item.employees / employees * 100).toFixed(2)}}%</div>
          </div>
        </template>
      </div>
    </div>
    <!--end::Body-->
  </div>
  <!--end::List Widget 6-->
</template>

<script>
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";
import useUserService from "@/r_services/RService.js";

import * as bootstrap from "bootstrap";
import Swal from "sweetalert2/dist/sweetalert2.min.js";

export default defineComponent({
  name: "getting-started",
  components:{
  },
  data() {
    return {
      title: "Statistics",
      list: [],
      employees: 0,
    }
  },
  mounted() {
    var that = this;
    useUserService.getUserData().then((data) => {
      that.employees = data["employees"];
    });
    useUserService.getAllTripsStatistics().then((data) => {
      that.list = data.data;
    });
  },
  methods: {
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Statistics", []);
    });

    return {
      getIllustrationsPath,
    };
  },
});
</script>
