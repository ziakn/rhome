<template>

  <!--begin::List Widget 6-->
  <div class="card py-10 px-10" :class="widgetClasses">
    <!--begin::Header-->
    <div class="card-header border-0 flex-column">
      <h1 style="color:black;">Statistics</h1>
      <h3 class="card-title fw-bolder text-dark text-left">Total number of employees and days per country</h3>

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

              <span class="text-muted fw-bold d-block">Total employees: {{ item.employees }}</span>
              <span class="text-muted fw-bold d-block">Total days: {{ item.duration }}</span>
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
      </div>
      <div class="col-5">
        <h3 class="card-title fw-bolder text-dark text-left">Total number of employees: {{employeeCounter}}</h3>
        <template v-for="(value,key) in progressData " :key="key">
          <div class="progress" style="height: 20px;margin: 10px 0px;">
            <div class="progress-bar" role="progressbar" :style="`width:${value}%`">{{value}}%</div>
          </div>
          <span class="fw-bold d-block">{{key}}</span>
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
      employeeData: [],
      employeeCounter: 0,
      progressData: {},
      invite_mail: "",
      modal: null,
    }
  },
  mounted() {
    // this.modal = new bootstrap.Modal(document.getElementById('kt_modal_1'));
    var that = this;
    useUserService.getAllTrips().then((data) => {
      console.log("!!!!!!");
      console.log(data.data);
      that.list = data.data;
      console.log(this.allTrips , "from all trips line 33");
    });
    useUserService.getAllEmployees().then((data) => {
      that.employeeData = data.map(({ residency }) => residency);
      that.employeeCounter = that.employeeData.length
      that.employeeData.forEach(element => {
        if(element in that.progressData){
          that.progressData[element]++;
        }else{
          that.progressData[element] = 1;
        }
      });
      for(var key in that.progressData){
        if(Object.prototype.hasOwnProperty.call(that.progressData,key)){
          that.progressData[key] = (that.progressData[key]/Object.keys(that.progressData).length)*100;
          that.progressData[key] = that.progressData[key].toFixed(2);
        }
      };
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
