<template>
  <!--<div class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10 flex-center">
          <h2 class="fs-2x fw-bolder mb-10">Welcome rhome!</h2>-->


          <!--begin::List Widget 3-->
          <div class="card text-left" :class="widgetClasses" style="max-width: 700px; margin: 0px auto;">
            <!--begin::Header-->
            <div class="card-header border-0">
              <h3 class="card-title fw-bolder text-dark">Todo</h3>

              <div class="card-toolbar">
                <!--begin::Menu-->
                <!--<button
                  type="button"
                  class="btn btn-sm btn-icon btn-color-primary btn-active-light-primary"
                  data-kt-menu-trigger="click"
                  data-kt-menu-placement="bottom-end"
                  data-kt-menu-flip="top-end"
                >
                  <span class="svg-icon svg-icon-2">
                    <inline-svg src="media/icons/duotune/general/gen024.svg" />
                  </span>
                </button>-->
                <!--end::Menu-->
              </div>
            </div>
            <!--end::Header-->

            <!--begin::Body-->
            <div class="card-body pt-2">
              <template v-for="(item, index) in listBasic" :key="index">
                <!--begin::Item-->
                <div
                  :class="{ 'mb-8': listBasic.length - 1 !== index }"
                  class="d-flex align-items-center"
                >
                  <!--begin::Bullet-->
                  <span
                    class="bullet bullet-vertical h-40px"
                    :class="`bg-${item.color}`"
                  ></span>
                  <!--end::Bullet-->

                  <!--begin::Checkbox-->
                  <div class="form-check form-check-custom form-check-solid mx-5" :class="`form-check-${item.color}`">
                    <input class="form-check-input" type="checkbox" value="" checked v-if="item.checked" />
                    <input class="form-check-input" type="checkbox" value="" v-else />
                  </div>
                  <!--end::Checkbox-->

                  <!--begin::Description-->
                  <div class="flex-grow-1" style="text-align: left;">
                    <a
                      href="#"
                      class="text-gray-800 text-hover-primary fw-bolder fs-6"
                      >{{ item.title }}</a
                    >

                    <!--<span class="text-muted fw-bold d-block">{{ item.text }}</span>-->
                  </div>
                  <!--end::Description-->

                  <!--<span
                    class="badge fs-8 fw-bolder"
                    :class="`badge-light-${item.color}`"
                    >New</span
                  >-->
                </div>
                <!--end:Item-->
              </template>
            </div>
            <!--end::Body-->
          </div>
          <!--end:List Widget 3-->



      <!--</div>
    </div>
  </div>-->

</template>

<script>
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
// import useUserService from "@/r_services/RService.js";
// import Swal from "sweetalert2/dist/sweetalert2.min.js";

export default defineComponent({
  name: "Checklist",
  props: {
    widgetClasses: String,
  },
  data() {
    return {
      listBasic: [
        // {
        //   color: "success",
        //   title: "Do you need a VISA?",
        //   text: "Due in 2 Days",
        //   checked: true,
        // },
        {
          color: "success",
          title: "Do you need a VISA?",
          checked: true,
        },
        {
          // color: "warning",
          color: "secondary",
          title: "Will this affect your personal tax?",
        },
        {
          color: "secondary",
          title: "Are there any travel restrictions?",
        },
        {
          color: "danger",
          title: "Is your insurance covering this?",
        },
      ],
    }
  },
  mounted() {
    // this.modal = new bootstrap.Modal(document.getElementById('kt_modal_1'));
    // var that = this;
    // useUserService.getUserData().then((data) => {
    //   console.log(data);
    //   that.isEmployer = data["type"] == "company";
    //   this.company_missing = data["company_details"] == null;
    // });
    // useUserService.getAllEmployees().then((data) => {
    //   that.tableData1 = data;
    // });
    // useUserService.getAllRequests().then((data) => {
    //   that.tableData2 = data;
    // });
    // useUserService.getTrips().then((data) => {
    //   that.tripsData1 = data;
    // });
    // console.log(this.tripsData1);
  },
  methods: {
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Dashboard", []);
    });
  },
});
</script>
