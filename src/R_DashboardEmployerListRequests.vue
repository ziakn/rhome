<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">
        <!-- pending -->

        <!--begin::Header-->
        <div class="card-header border-0 pt-5">
          <h3 class="card-title align-items-start flex-column">
            <span class="card-label fw-bolder fs-3 mb-1">Pending trip requests</span>

            <span class="text-muted mt-1 fw-bold fs-7">In total {{ pendingData?.length }} requests</span>
          </h3>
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
            </button>
            <Dropdown2></Dropdown2>-->
            <!--end::Menu-->
          </div>
        </div>
        <!--end::Header-->

        <!--begin::Body-->
        <div class="card-body py-3">
          <!--begin::Table container-->
          <div class="table-responsive">
            <!--begin::Table-->
            <table
                class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
            >
              <!--begin::Table head-->
              <thead>
              <tr class="fw-bolder text-muted">
                <!--<th class="w-25px">
                  <div class="form-check form-check-sm form-check-custom form-check-solid" >
                    <input class="form-check-input" type="checkbox" @change=" checkedRows = checkedRows.length === 6 ? [] : [0, 1, 2, 3, 4, 5] " />
                  </div>
                </th>-->
                <th class="min-w-150px" style="text-align: left!important;">Name</th>
                <th class="min-w-140px">Status</th>
                <th class="min-w-120px">Destination</th>
                <th class="min-w-120px">Days</th>
                <th class="min-w-120px">Risk</th>
                <th class="min-w-100px text-end"></th>
              </tr>
              </thead>
              <!--end::Table head-->

              <!--begin::Table body-->
              <tbody>

              <tr v-if="this.loading" style="position: relative; height:50px;">
                <div style="position: absolute; left:50%">
                  <div class="spinner-border" role="status">
                    <span class="sr-only">Loading...</span>
                  </div>
                </div>
              </tr>

              <tr v-if="pendingData.length == 0">
                <td style="text-align: left!important;">None.</td>
              </tr>

              <template v-for="(item, index) in pendingData" :key="index">
                <tr>
                  <!--<td>
                    <div class="form-check form-check-sm form-check-custom form-check-solid">
                      <input class="form-check-input widget-13-check" type="checkbox" :value="index"
                             v-model="checkedRows"/>
                    </div>
                  </td>-->

                  <td style="text-align: left!important;">
                    <router-link :to="'/profile_employee/' + item.employee_details.id"
                                 class="text-dark fw-bolder text-hover-primary fs-6">
                      {{ item.employee_details.name }}
                    </router-link>
                    <!--<a href="#" class="text-dark fw-bolder text-hover-primary fs-6" >{{ item.name }}</a >-->
                  </td>

                  <td>
                    {{ item.status }}
                  </td>

                  <td>
                    {{ item.destination_country }}
                    <span class="text-muted fw-bold text-muted d-block fs-7">{{ item.destination_region }}</span>
                  </td>

                  <td>
                    {{ Math.ceil((Date.parse(item.end_date) - Date.parse(item.start_date)) / (1000 * 60 * 60 * 24)) }}
                  </td>

                  <td class="text-dark fw-bolder fs-6">

                    <div v-if="item.verdict == 'GREEN'"
                         class="form-check form-check-custom form-check-solid form-check-success"
                         style="display:inline-flex">
                      <input type="radio" value=""
                             id="flexRadioChecked" checked="checked"
                             readonly/>
                    </div>

                    <div v-if="item.verdict == 'ORANGE'"
                         class="form-check form-check-custom form-check-solid form-check-warning"
                         style="display:inline-flex">
                      <input class="form-check-input" type="radio" value="" id="flexRadioChecked" checked="checked"
                             readonly/>
                    </div>

                    <div v-if="item.verdict == 'RED'"
                         class="form-check form-check-custom form-check-solid form-check-danger"
                         style="display:inline-flex">
                      <input @click="getTripData(item)" data-bs-toggle="modal" data-bs-target="#kt_modal_1"
                             class="form-check-input" type="radio" value="" id="flexRadioChecked" checked="checked"
                             readonly/>
                    </div>

                    <!--{{ item.verdict }}-->
                  </td>

                  <!--<td>
                    <span :class="`badge-light-${item.status.color}`" class="badge" >{{ item.status.label }}</span>
                  </td>-->

                  <td class="text-end">
                    <!--<a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1" >
                      <span class="svg-icon svg-icon-3">
                        <inline-svg src="media/icons/duotune/general/gen019.svg" />
                      </span>
                    </a>

                    <a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1" >
                      <span class="svg-icon svg-icon-3">
                        <inline-svg src="media/icons/duotune/art/art005.svg" />
                      </span>
                    </a>

                    <a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm" >
                      <span class="svg-icon svg-icon-3">
                        <inline-svg src="media/icons/duotune/general/gen027.svg" />
                      </span>
                    </a>-->
                    <router-link :to="'/approve_request/' + item.id"
                                 class="btn btn-outline btn-outline-dashed btn-outline-primary btn-active-light-primary btn-sm">
                      More
                    </router-link>
                  </td>
                </tr>
              </template>
              </tbody>
              <!--end::Table body-->
            </table>
            <!--end::Table-->
          </div>
          <!--end::Table container-->
        </div>
        <!--end::Body-->


        <!--        consultation -->

        <!--begin::Header-->
        <div class="card-header border-0 pt-8">
          <h3 class="card-title align-items-start flex-column">
            <span class="card-label fw-bolder fs-3 mb-1">Consultation trip requests</span>

            <span class="text-muted mt-1 fw-bold fs-7">In total {{ consultationData?.length }} requests</span>
          </h3>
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
            </button>
            <Dropdown2></Dropdown2>-->
            <!--end::Menu-->
          </div>
        </div>
        <!--end::Header-->

        <!--begin::Body-->
        <div class="card-body py-3">
          <!--begin::Table container-->
          <div class="table-responsive">
            <!--begin::Table-->
            <table
                class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
            >
              <!--begin::Table head-->
              <thead>
              <tr class="fw-bolder text-muted">
                <th class="min-w-150px" style="text-align: left!important;">Name</th>
                <th class="min-w-140px">Status</th>
                <th class="min-w-120px">Destination</th>
                <th class="min-w-120px">Days</th>
                <th class="min-w-120px">Risk</th>
                <th class="min-w-100px text-end"></th>
              </tr>
              </thead>
              <!--end::Table head-->

              <!--begin::Table body-->
              <tbody>

              <tr v-if="this.loading" style="position: relative; height:50px;">
                <div style="position: absolute; left:50%">
                  <div class="spinner-border" role="status">
                    <span class="sr-only">Loading...</span>
                  </div>
                </div>
              </tr>

              <tr v-if="consultationData.length == 0">
                <td style="text-align: left!important;">None.</td>
              </tr>

              <template v-for="(item, index) in consultationData" :key="index">
                <tr>
                  <td style="text-align: left!important;">
                    <router-link :to="'/profile_employee/' + item.employee_details.id"
                                 class="text-dark fw-bolder text-hover-primary fs-6">
                      {{ item.employee_details.name }}
                    </router-link>
                    <!--<a href="#" class="text-dark fw-bolder text-hover-primary fs-6" >{{ item.name }}</a >-->
                  </td>

                  <td>
                    {{ item.status }}
                  </td>

                  <td>
                    {{ item.destination_country }}
                    <span class="text-muted fw-bold text-muted d-block fs-7">{{ item.destination_region }}</span>
                  </td>

                  <td>
                    {{ Math.ceil((Date.parse(item.end_date) - Date.parse(item.start_date)) / (1000 * 60 * 60 * 24)) }}
                  </td>

                  <td class="text-dark fw-bolder fs-6">

                    <div v-if="item.verdict == 'GREEN'"
                         class="form-check form-check-custom form-check-solid form-check-success"
                         style="display:inline-flex">
                      <input class="form-check-input" type="radio" value="" id="flexRadioChecked" checked="checked"
                             readonly/>
                    </div>

                    <div v-if="item.verdict == 'ORANGE'"
                         class="form-check form-check-custom form-check-solid form-check-warning"
                         style="display:inline-flex">
                      <input class="form-check-input" type="radio" value="" id="flexRadioChecked" checked="checked"
                             readonly/>
                    </div>

                    <div v-if="item.verdict == 'RED'"
                         class="form-check form-check-custom form-check-solid form-check-danger"
                         style="display:inline-flex">
                      <input class="form-check-input" type="radio" value="" id="flexRadioChecked" checked="checked"
                             @click="getTripData(item)" data-bs-toggle="modal" data-bs-target="#kt_modal_1"
                             readonly/>
                    </div>

                    <!--{{ item.verdict }}-->
                  </td>

                  <!--<td>
                    <span :class="`badge-light-${item.status.color}`" class="badge" >{{ item.status.label }}</span>
                  </td>-->

                  <td class="text-end">
                    <!--<a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1" >
                      <span class="svg-icon svg-icon-3">
                        <inline-svg src="media/icons/duotune/general/gen019.svg" />
                      </span>
                    </a>

                    <a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1" >
                      <span class="svg-icon svg-icon-3">
                        <inline-svg src="media/icons/duotune/art/art005.svg" />
                      </span>
                    </a>

                    <a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm" >
                      <span class="svg-icon svg-icon-3">
                        <inline-svg src="media/icons/duotune/general/gen027.svg" />
                      </span>
                    </a>-->
                    <router-link :to="'/approve_request/' + item.id"
                                 class="btn btn-outline btn-outline-dashed btn-outline-primary btn-active-light-primary btn-sm">
                      More
                    </router-link>
                  </td>
                </tr>
              </template>
              </tbody>
              <!--end::Table body-->
            </table>
            <!--end::Table-->
          </div>
          <!--end::Table container-->
        </div>
        <!--end::Body-->


        <!-- Approved -->

        <!--begin::Header-->
        <div class="card-header border-0 pt-8">
          <h3 class="card-title align-items-start flex-column">
            <span class="card-label fw-bolder fs-3 mb-1">Approved trip requests</span>

            <span class="text-muted mt-1 fw-bold fs-7">In total {{ approvedData?.length }} requests</span>
          </h3>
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
            </button>
            <Dropdown2></Dropdown2>-->
            <!--end::Menu-->
          </div>
        </div>
        <!--end::Header-->

        <!--begin::Body-->
        <div class="card-body py-3">
          <!--begin::Table container-->
          <div class="table-responsive">
            <!--begin::Table-->
            <table
                class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
            >
              <!--begin::Table head-->
              <thead>
              <tr class="fw-bolder text-muted">
                <th class="min-w-150px" style="text-align: left!important;">Name</th>
                <th class="min-w-140px">Status</th>
                <th class="min-w-120px">Destination</th>
                <th class="min-w-120px">Days</th>
                <th class="min-w-120px">Risk</th>
                <th class="min-w-100px text-end"></th>
              </tr>
              </thead>
              <!--end::Table head-->

              <!--begin::Table body-->
              <tbody>

              <tr v-if="this.loading" style="position: relative; height:50px;">
                <div style="position: absolute; left:50%">
                  <div class="spinner-border" role="status">
                    <span class="sr-only">Loading...</span>
                  </div>
                </div>
              </tr>

              <tr v-if="approvedData.length == 0">
                <td style="text-align: left!important;">None.</td>
              </tr>

              <template v-for="(item, index) in approvedData" :key="index">
                <tr>
                  <td style="text-align: left!important;">
                    <router-link :to="'/profile_employee/' + item.employee_details.id"
                                 class="text-dark fw-bolder text-hover-primary fs-6">
                      {{ item.employee_details.name }}
                    </router-link>
                    <!--<a href="#" class="text-dark fw-bolder text-hover-primary fs-6" >{{ item.name }}</a >-->
                  </td>

                  <td>
                    {{ item.status }}
                  </td>

                  <td>
                    {{ item.destination_country }}
                    <span class="text-muted fw-bold text-muted d-block fs-7">{{ item.destination_region }}</span>
                  </td>

                  <td>
                    {{ Math.ceil((Date.parse(item.end_date) - Date.parse(item.start_date)) / (1000 * 60 * 60 * 24)) }}
                  </td>

                  <td class="text-dark fw-bolder fs-6">

                    <div v-if="item.verdict == 'GREEN'"
                         class="form-check form-check-custom form-check-solid form-check-success"
                         style="display:inline-flex">
                      <input class="form-check-input" type="radio" value="" id="flexRadioChecked" checked="checked"
                             readonly/>
                    </div>

                    <div v-if="item.verdict == 'ORANGE'"
                         class="form-check form-check-custom form-check-solid form-check-warning"
                         style="display:inline-flex">
                      <input class="form-check-input" type="radio" value="" id="flexRadioChecked" checked="checked"
                             readonly/>
                    </div>

                    <div v-if="item.verdict == 'RED'"
                         class="form-check form-check-custom form-check-solid form-check-danger"
                         style="display:inline-flex">
                      <input class="form-check-input" type="radio" value="" id="flexRadioChecked" checked="checked"
                             @click="getTripData(item)" data-bs-toggle="modal" data-bs-target="#kt_modal_1"
                             readonly/>
                    </div>
                  </td>

                  <!--<td>
                    <span :class="`badge-light-${item.status.color}`" class="badge" >{{ item.status.label }}</span>
                  </td>-->

                  <td class="text-end">
                    <!--<a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1" >
                      <span class="svg-icon svg-icon-3">
                        <inline-svg src="media/icons/duotune/general/gen019.svg" />
                      </span>
                    </a>

                    <a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1" >
                      <span class="svg-icon svg-icon-3">
                        <inline-svg src="media/icons/duotune/art/art005.svg" />
                      </span>
                    </a>

                    <a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm" >
                      <span class="svg-icon svg-icon-3">
                        <inline-svg src="media/icons/duotune/general/gen027.svg" />
                      </span>
                    </a>-->
                    <router-link :to="'/approve_request/' + item.id"
                                 class="btn btn-outline btn-outline-dashed btn-outline-primary btn-active-light-primary btn-sm">
                      More
                    </router-link>
                  </td>
                </tr>
              </template>
              </tbody>
              <!--end::Table body-->
            </table>
            <!--end::Table-->
          </div>
          <!--end::Table container-->
        </div>
        <!--begin::Body-->

        <!-- end of approved trip request -->

      </div>

      <div class="d-flex flex-column flex-row-fluid" style="align-items: flex-end">
        <div>
          <div class="mx-10 float-right form-check form-check-custom form-check-solid form-check-primary"
               style="display:inline-flex;float:right;">
<!--            <input checked="checked" class="form-check-input" readonly type="radio"/>-->
            <div class="legend-map bg-primary"></div>
            <span class="px-2">Destination of trip</span>
          </div>
          <div class="mx-10 float-right form-check form-check-custom form-check-solid form-check-success"
               style="display:inline-flex;float:right;">
<!--            <input checked="checked" class="form-check-input" readonly type="radio"/>-->
            <div class="legend-map bg-success"></div>
            <span class="px-2">Origin country of company</span>
          </div>
        </div>
      </div>


      <div id="kt_modal_1" class="modal fade" tabindex="-1">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h3 class="fow-bold">Risk</h3>
              <!--begin::Close-->
              <div aria-label="Close" class="btn btn-icon btn-sm btn-active-light-primary ms-2" data-bs-dismiss="modal">
                <span class="svg-icon svg-icon-2x"></span>
              </div>
              <!--end::Close-->
            </div>

            <div class="modal-body">
              <p class="fs-5">
                This request is considered high risk, find out why it is, and what to do to fix it in the checklist
                <router-link :to="'/approve_request/' + currentTripRequest.id">[here]</router-link>
              </p>
            </div>

            <div class="modal-footer">
              <button class="btn btn-light" data-bs-dismiss="modal" type="button">Close</button>
            </div>
          </div>
        </div>
      </div>

      <Map ref="map"/>

    </div>

    <div class="modal fade" tabindex="-1" id="kt_modal_1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h3 class="fow-bold">Risk</h3>
            <!--begin::Close-->
            <div class="btn btn-icon btn-sm btn-active-light-primary ms-2" aria-label="Close" data-bs-dismiss="modal">
              <span class="svg-icon svg-icon-2x"></span>
            </div>
            <!--end::Close-->
          </div>

          <div class="modal-body">
            <p class="fs-5">
              This request is considered high risk, find out why it is, and what to do to fix it in the checklist
              <router-link :to="'/approve_request/' + currentTripRequest.id">[here]</router-link>
            </p>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-light" data-bs-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
    </div>
    <!--    <BaseModal v-model="formDialog" />-->

  </div>
</template>

<script lang="js">
import {defineComponent, onMounted} from "vue";
import {setCurrentPageBreadcrumbs} from "@/core/helpers/breadcrumb";
import {getIllustrationsPath} from "@/core/helpers/assets";
// import Dropdown2 from "@/components/dropdown/Dropdown2.vue";
import useUserService from "@/r_services/RService.js";
import Map from "@/Map.vue";
// import Datatable from "@/components/kt-datatable/KTDatatable.vue";

// import BaseModal from '@/components/BaseModal.vue'

export default defineComponent({
  name: "dashboard_employer",
  components: {
    Map,
    // Datatable,
    // Dropdown2
    // BaseModal
  },
  mounted() {
    var that = this;
    var myModalEl = document.getElementById('kt_modal_1');
    useUserService.getAllRequests().then((data) => {
      console.log('data', data);
      this.loading = false;
      this.tableData1 = data;

      data.forEach((item) => {
        that.countries.push(item["destination_country"]);
      });
      var company_country = "";
      if (that.countries.length > 0) {
        company_country = data[0]["company_details"]["country"];
        that.countries.push(company_country);
      }

      that.$refs.map.load(that.countries, company_country);
    });

    var myModalEl = document.getElementById('kt_modal_1') as HTMLDivElement;
  },
  computed: {
    consultationData() {
      let newArray: any[] = [];
      this.tableData1.filter((request) => {
        if (request.status === "Consultation") {
          newArray.push(request);
        }
      })
      return newArray;
    },
    pendingData() {
      let newArray: any[] = [];
      this.tableData1.filter((request) => {
        if (request.status === "Pending") {
          newArray.push(request);
        }
      })
      return newArray;
    },
    approvedData() {
      let newArray: any[] = [];
      this.tableData1.filter((request) => {
        if (request.status === "Approved") {
          newArray.push(request);
        }
      })
      return newArray;
    },
  },
  methods: {
    getTripData(item) {
      this.currentTripRequest = item
    }
  },
  data() {
    return {
      countries: [],
      loading: true,
      checkedRows: [],
      tableData1: [],
      formDialog: false,
      currentTripRequest: {}
    }
  },
  methods: {
    getTripData(item) {
      this.currentTripRequest = item
    }
  },
  computed: {
    consultationData() {
      let newArray = [];
      this.tableData1.filter((request) => {
        if (request.status === "Consultation") {
          newArray.push(request);
        }
      })
      return newArray;
    },
    pendingData() {
      let newArray = [];
      this.tableData1.filter((request) => {
        if (request.status === "Pending") {
          newArray.push(request);
        }
      })
      return newArray;
    },
    approvedData() {
      let newArray = [];
      this.tableData1.filter((request) => {
        if (request.status === "Approved") {
          newArray.push(request);
        }
      })
      return newArray;
    },
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Requests Overview", []);
    });

    return {
      getIllustrationsPath,
    };
  },
});
</script>
<style scoped>
.legend-map {
  height: 22px;
  width: 22px;
  border-radius: 5px;
}
</style>
