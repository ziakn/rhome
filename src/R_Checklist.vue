<template>
  <!--<div class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10 flex-center">
          <h2 class="fs-2x fw-bolder mb-10">Welcome rhome!</h2>-->


          <!--begin::List Widget 3-->
          <div class="card text-left" :class="widgetClasses" style="max-width: 700px; margin: 0px auto;">

            <div class="card-header border-0">
              <h2 class="fw-bolder text-dark">Checklist for your journey</h2>
              <p>The following checklist ensures you are ready and prepared for your journey. This includes compliance topics that are mandatory, but also simple checks for whether you have good Wifi or a good place to work in your destination country.</p>
              <p>We encourage you to go through this checklist!</p>
            </div>


            <!--begin::Header-->
            <div class="card-header border-0">
              <h3 class="card-title fw-bolder text-dark">To Do - Basics [MANDATORY]</h3>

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
                <div :class="{ 'mb-7': listBasic.length - 1 !== index }" class="d-flex align-items-center">
                  <span class="bullet bullet-vertical h-40px" :class="`bg-${item.color}`"></span>

                  <div class="form-check form-check-custom form-check-solid mx-5" :class="`form-check-${item.color}`">
                    <input class="form-check-input checkbox" type="checkbox" value="" checked v-if="item.checked" @change="update" />
                    <input class="form-check-input checkbox" type="checkbox" value="" v-else @change="update" />
                  </div>

                  <div class="flex-grow-1" style="text-align: left;">
                    <span class="text-gray-800 text-hover-primary fw-bolder fs-6" v-html="item.title"></span>
                    <!--<span class="text-muted fw-bold d-block">{{ item.text }}</span>-->
                  </div>
                  <!--<span class="badge fs-8 fw-bolder" :class="`badge-light-${item.color}`">New</span>-->
                </div>

                <div class="flex row g-5 g-xl-8 mb-8">
                  <div v-for="(partner, i) in item.partners" class="col-xl-6" :key="i">
                    <a :href="partner['url']" class="card hoverable mb-5 border border-primary border-dashed" target="_blank">
                      <div class="card-body">
                        <!--<span :class="`svg-icon-white`" class="svg-icon svg-icon-3x mx-n1">
                          <inline-svg src="/media/icons2/stockholm/General/User.svg" />
                        </span>-->
                        <div :class="`text-primary`" class="fw-bolder fs-3 mb-2 mt-0">
                          {{ partner["name"] }}
                        </div>
                        <div :class="`text-primary`" class="fw-bold fs-7">
                          {{ partner["desc"] }}
                        </div>
                      </div>
                    </a>
                  </div>
                </div>

                <!--end:Item-->
              </template>
            </div>
            <!--end::Body-->
          </div>
          <!--end:List Widget 3-->


          <!--begin::List Widget 3-->
          <div class="card text-left" :class="widgetClasses" style="max-width: 700px; margin: 0px auto;">
            <!--begin::Header-->
            <div class="card-header border-0">
              <h3 class="card-title fw-bolder text-dark">To Do - Stay & Work</h3>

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
              <template v-for="(item, index) in listWork" :key="index">
                <!--begin::Item-->
                <div :class="{ 'mb-7': listWork.length - 1 !== index }" class="d-flex align-items-center">
                  <span class="bullet bullet-vertical h-40px" :class="`bg-${item.color}`"></span>

                  <div class="form-check form-check-custom form-check-solid mx-5" :class="`form-check-${item.color}`">
                    <input class="form-check-input checkbox" type="checkbox" value="" checked v-if="item.checked" @change="update" />
                    <input class="form-check-input checkbox" type="checkbox" value="" v-else @change="update" />
                  </div>

                  <div class="flex-grow-1" style="text-align: left;">
                    <span class="text-gray-800 text-hover-primary fw-bolder fs-6" v-html="item.title"></span>
                    <!--<span class="text-muted fw-bold d-block">{{ item.text }}</span>-->
                  </div>
                  <!--<span class="badge fs-8 fw-bolder" :class="`badge-light-${item.color}`">New</span>-->
                </div>

                <div class="flex row g-5 g-xl-8 mb-8">
                  <div v-for="(partner, i) in item.partners" class="col-xl-6" :key="i">
                    <a :href="partner['url']" class="card hoverable mb-5 border border-primary border-dashed" target="_blank">
                      <div class="card-body">
                        <!--<span :class="`svg-icon-white`" class="svg-icon svg-icon-3x mx-n1">
                          <inline-svg src="/media/icons2/stockholm/General/User.svg" />
                        </span>-->
                        <div :class="`text-primary`" class="fw-bolder fs-3 mb-2 mt-0">
                          {{ partner["name"] }}
                        </div>
                        <div :class="`text-primary`" class="fw-bold fs-7">
                          {{ partner["desc"] }}
                        </div>
                      </div>
                    </a>
                  </div>
                </div>

                <!--end:Item-->
              </template>
            </div>
            <!--end::Body-->
          </div>
          <!--end:List Widget 3-->


          <!--begin::List Widget 3-->
          <div class="card text-left" :class="widgetClasses" style="max-width: 700px; margin: 0px auto;">
            <!--begin::Header-->
            <div class="card-header border-0">
              <h3 class="card-title fw-bolder text-dark">To Do - Community & Fun</h3>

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
              <template v-for="(item, index) in listCommunity" :key="index">
                <!--begin::Item-->
                <div :class="{ 'mb-7': listCommunity.length - 1 !== index }" class="d-flex align-items-center">
                  <span class="bullet bullet-vertical h-40px" :class="`bg-${item.color}`"></span>

                  <div class="form-check form-check-custom form-check-solid mx-5" :class="`form-check-${item.color}`">
                    <input class="form-check-input checkbox" type="checkbox" value="" checked v-if="item.checked" @change="update" />
                    <input class="form-check-input checkbox" type="checkbox" value="" v-else @change="update" />
                  </div>

                  <div class="flex-grow-1" style="text-align: left;">
                    <span class="text-gray-800 text-hover-primary fw-bolder fs-6" v-html="item.title"></span>
                    <!--<span class="text-muted fw-bold d-block">{{ item.text }}</span>-->
                  </div>
                  <!--<span class="badge fs-8 fw-bolder" :class="`badge-light-${item.color}`">New</span>-->
                </div>

                <div class="flex row g-5 g-xl-8 mb-8">
                  <div v-for="(partner, i) in item.partners" class="col-xl-6" :key="i">
                    <a :href="partner['url']" class="card hoverable mb-5 border border-primary border-dashed" target="_blank">
                      <div class="card-body">
                        <!--<span :class="`svg-icon-white`" class="svg-icon svg-icon-3x mx-n1">
                          <inline-svg src="/media/icons2/stockholm/General/User.svg" />
                        </span>-->
                        <div :class="`text-primary`" class="fw-bolder fs-3 mb-2 mt-0">
                          {{ partner["name"] }}
                        </div>
                        <div :class="`text-primary`" class="fw-bold fs-7">
                          {{ partner["desc"] }}
                        </div>
                      </div>
                    </a>
                  </div>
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
import useUserService from "@/r_services/RService.js";
// import Swal from "sweetalert2/dist/sweetalert2.min.js";
import toastr from "toastr";

export default defineComponent({
  name: "Checklist",
  props: {
    widgetClasses: String,
    tripid: Number
  },
  data() {
    return {
      listWork: [],
      listCommunity: [],
      listBasic: [
        // // {
        // //   color: "success",
        // //   title: "Do you need a VISA?",
        // //   text: "Due in 2 Days",
        // //   checked: true,
        // // },
        // {
        //   color: "success",
        //   title: "Do you need a VISA?",
        //   checked: true,
        // },
        // {
        //   // color: "warning",
        //   color: "secondary",
        //   title: "Will this affect your personal tax?",
        // },
        // {
        //   color: "secondary",
        //   title: "Are there any travel restrictions?",
        // },
        // {
        //   color: "danger",
        //   title: "Is your insurance covering this?",
        // },
      ],
    }
  },
  mounted() {
    var that = this;
    useUserService.getChecklist(this.tripid).then((data) => {
      console.log(data);
      that.listBasic = data["basic"];
      that.listWork = data["stay_and_work"];
      that.listCommunity = data["community"];
    });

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
    update() {
      var arr = [];
      document.querySelectorAll(".checkbox").forEach((el) => {
        arr.push(el.checked);
      });

      console.log(arr);

      useUserService.updateChecklist(arr, this.tripid).then((data) => {
        console.log(data);

        toastr.options = {
          "closeButton": false,
          "debug": false,
          "newestOnTop": false,
          "progressBar": false,
          "positionClass": "toastr-top-right",
          "preventDuplicates": false,
          "onclick": null,
          "showDuration": "300",
          "hideDuration": "1000",
          "timeOut": "5000",
          "extendedTimeOut": "1000",
          "showEasing": "swing",
          "hideEasing": "linear",
          "showMethod": "fadeIn",
          "hideMethod": "fadeOut"
        };

        toastr.success("Updated checklist!");
      });
    }
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Dashboard", []);
    });
  },
});
</script>
