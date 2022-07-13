<template>

  <div v-if="this.isEmployer" class="row g-5 g-xl-8 mb-8">
    <div class="col-xl-4">
      <!--begin::Statistics Widget 5-->
      <router-link class="card hoverable bg-success" to="/list_requests">
        <div class="card-body">
          <span :class="`svg-icon-white`" class="svg-icon svg-icon-3x mx-n1">
            <inline-svg src="/media/icons2/stockholm/Map/Compass.svg"/>
          </span>
          <div ref="request" :class="`text-inverse-success`" class="fw-bolder fs-2 mb-2 mt-5">
            <!--            {{ tableData2.length }}-->
            0
          </div>
          <div :class="`text-inverse-success`" class="fw-bold fs-7">
            {{$t("Requests")}}
          </div>
        </div>
      </router-link>
      <!--end::Statistics Widget 5-->
    </div>

    <div class="col-xl-4">
      <!--begin::Statistics Widget 5-->
      <router-link class="card hoverable bg-primary" to="/list_employees">
        <div class="card-body">
          <span :class="`svg-icon-white`" class="svg-icon svg-icon-3x mx-n1">
            <inline-svg src="/media/icons2/stockholm/General/User.svg"/>
          </span>
          <div ref="employee" :class="`text-inverse-primary`" class="fw-bolder fs-2 mb-2 mt-5">
            <!--            {{ tableData1.length }}-->
            0
          </div>
          <div :class="`text-inverse-primary`" class="fw-bold fs-7">
            {{$t("Employees")}}
          </div>
        </div>
      </router-link>
      <!--end::Statistics Widget 5-->
    </div>

    <!-- statistic segment card  -->

    <div class="col-xl-4">
      <!--begin::Statistics Widget 5-->
      <router-link class="card hoverable bg-warning" to="/trips/statistics">
        <div class="card-body">
          <span :class="`svg-icon-white`" class="svg-icon svg-icon-3x mx-n1">
            <inline-svg src="/media/icons/duotune/graphs/gra001.svg"/>
          </span>
          <div :class="`text-inverse-success`" class="fw-bolder fs-2 mb-2 mt-5">
            -
            <!-- <i class="fas fa-chart-pie text-secondary fs-1 "></i> 350 Worldwide -->
            <!-- {{ tableData2.length }} -->
          </div>
          <div :class="`text-inverse-success`" class="fw-bold fs-7">
            {{$t("Statistics")}}
          </div>
        </div>
      </router-link>
      <!--end::Statistics Widget 5-->
    </div>
    <!-- end of statistic segment  -->
  </div>

  <div v-if="this.isEmployer" class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">
        <h2 class="fs-2x fw-bolder mb-10">{{$t("WelcomeRhome")}}</h2>

        <p class="text-gray-400 fs-5 fw-bold mb-13">
          <span>{{$t("txt36")}}</span>
        </p>
      </div>
    </div>
  </div>

  <div id="kt_modal_1" class="modal fade" tabindex="-1">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">{{$t("txt37")}}</h5>
          <div aria-label="Close" class="btn btn-icon btn-sm btn-active-light-primary ms-2" data-bs-dismiss="modal">
            <span class="svg-icon svg-icon-2x"></span>
          </div>
        </div>
        <div class="modal-body">
          <div class="fv-row mb-10">
            <label class="form-label">{{$t("txt38")}}</label><br>
            <input v-model="invite_mail" class="form-control form-control-solid" placeholder="E-Mail address"
                   type="email"/>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-primary" type="button" @click="send_invite">{{$t("SendInvite")}}</button>
        </div>
      </div>
    </div>
  </div>


  <div v-if="!this.isEmployer" class="card">
    <!--begin::Header-->
    <div class="card-header align-items-center border-0 mt-4">


    </div>
    <!--end::Header-->

    <!--begin::Body-->
    <div class="card-body pt-5">
      <!--begin::Timeline-->
      <div class="timeline-label">
        <!--begin::Item-->
        <div class="timeline-item">
          <!--begin::Label-->
          <div class="timeline-label fw-bolder text-gray-800 fs-6"></div>
          <!--end::Label-->

          <!--begin::Badge-->
          <div class="timeline-badge">
            <i class="fa fa-genderless text-warning fs-1"></i>
          </div>
          <!--end::Badge-->

          <!--begin::Text-->
          <div class="fw-mormal timeline-content fw-bolder text-gray ps-3">
           Create a new trip below
          </div>
          <!--end::Text-->
        </div>
        <!--end::Item-->

        <!--begin::Item-->
        <div class="timeline-item">
          <!--begin::Label-->
          <div class="timeline-label fw-bolder text-gray-800 fs-6"></div>
          <!--end::Label-->

          <!--begin::Badge-->
          <div class="timeline-badge">
            <i class="fa fa-genderless text-success fs-1"></i>
          </div>
          <!--end::Badge-->

          <!--begin::Content-->
          <div class="timeline-content d-flex">
            <span class="fw-bolder text-gray-800 ps-3">We automatically assess the request and let your employer know</span>
          </div>
          <!--end::Content-->
        </div>
        <!--end::Item-->

        <!--begin::Item-->
        <div class="timeline-item">
          <!--begin::Label-->
          <div class="timeline-label fw-bolder text-gray-800 fs-6"></div>
          <!--end::Label-->

          <!--begin::Badge-->
          <div class="timeline-badge">
            <i class="fa fa-genderless text-danger fs-1"></i>
          </div>
          <!--end::Badge-->

          <!--begin::Desc-->
          <div class="timeline-content fw-bolder text-gray-800 ps-3">
            The employer fixes any outstanding issues and accepts your request.
          </div>
          <!--end::Desc-->
        </div>
        <!--end::Item-->

        <!--begin::Item-->
        <div class="timeline-item">
          <!--begin::Label-->
          <div class="timeline-label fw-bolder text-gray-800 fs-6"></div>
          <!--end::Label-->

          <!--begin::Badge-->
          <div class="timeline-badge">
            <i class="fa fa-genderless text-primary fs-1"></i>
          </div>
          <!--end::Badge-->

          <!--begin::Text-->
          <div class="timeline-content fw-mormal fw-bolder text-gray ps-3">
            We help you with checklists to actually plan the trip!
          </div>
          <!--end::Text-->
        </div>
        <!--end::Item-->
      </div>
      <!--end::Timeline-->
    </div>
  <!--end: List Widget 5-->
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10 flex-center">
        <h2 class="fs-2x fw-bolder mb-10">{{$t("WelcomeRhome")}}</h2>

        <div v-if="company_missing"
             class="alert alert-dismissible bg-light-danger border border-danger border-dashed d-flex flex-column flex-sm-row w-100 p-5 mt-10">
            <span class="svg-icon svg-icon-2hx svg-icon-danger me-4 mb-5 mb-sm-0">
                <inline-svg src="media/icons/duotune/general/gen048.svg"/>
            </span>
          <div class="d-flex flex-column pe-0 pe-sm-10">
                <span>
                    {{$t("txt39")}}
                    <button
                        class="btn btn-outline btn-outline-dashed btn-outline-primary btn-active-light-primary btn-sm mx-5 mb-1"
                        data-bs-target="#kt_modal_1" data-bs-toggle="modal"
                    >
                      {{$t("txt40")}}
                    </button>
                </span>
          </div>
          <button class="position-absolute position-sm-relative m-2 m-sm-0 top-0 end-0 btn btn-icon ms-sm-auto"
                  data-bs-dismiss="alert"
                  type="button">
            <i class="bi bi-x fs-1 text-danger"></i>
          </button>
        </div>


        <router-link v-if="!company_missing" to="/create_trip">
          <button v-if="!this.isEmployer" class="btn btn-success er fs-6 px-8 py-4 shadow mt-0 mb-10" type="button">
            {{$t("CreateTrip")}}
          </button>
        </router-link>
        <div v-else>
          <button v-if="!this.isEmployer" class="btn btn-success er fs-6 px-8 py-4 shadow mt-0 mb-10" disabled
                  type="button">
            {{$t("CreateTrip")}}
          </button>
        </div>

        <!--begin::Table container-->
        <div v-if="this.tripsData1.length > 0" class="table-responsive" style="max-width: 700px; margin: 0 auto">
          <!--begin::Table-->
          <table
              class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
          >
            <!--begin::Table head-->
            <thead>
            <tr class="fw-bolder text-muted">
              <th class="min-w-150px text-start">{{$t("Destination")}}</th>
              <th class="min-w-140px">{{$t("StartDate")}}</th>
              <th class="min-w-120px">{{$t("EndDate")}}</th>
              <th class="min-w-140px">{{$t("Status")}}</th>
              <th class="min-w-100px text-end">{{$t("Actions")}}</th>
            </tr>
            </thead>
            <!--end::Table head-->

            <!--begin::Table body-->
            <tbody>
            <template v-for="(item, index) in this.tripsData1" :key="index">
              <tr>
                <td class="text-start">
                  <router-link :to="'/trip/' + item.id" class="text-dark fw-bolder text-hover-primary fs-6">
                    {{ item.destination_country }}, {{ item.destination_region }}
                  </router-link>
                </td>

                <td>
                  {{ item.start_date }}
                </td>

                <td>
                  {{ item.end_date }}
                </td>

                <td>
                  {{ $t(item.status) }}
                </td>

                <td class="text-end">
                  <router-link :to="'/trip/' + item.id"
                               class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1">
                        <span class="svg-icon svg-icon-3">
                          <inline-svg src="media/icons/duotune/general/gen004.svg"/>
                        </span>
                  </router-link>

                  <router-link :to="'/edit_trip/' + item.id"
                               class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1">
                        <span class="svg-icon svg-icon-3">
                          <inline-svg src="media/icons/duotune/art/art005.svg"/>
                        </span>
                  </router-link>

                  <a class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm "
                     data-bs-target="#showDeletePopUp"
                     data-bs-toggle="modal" href="#"
                     @click="getTripData(item)">
                        <span class="svg-icon svg-icon-3">
                          <inline-svg src="media/icons/duotune/general/gen027.svg"/>
                        </span>
                  </a>

                  <!-- trip delete modal -->

                  <div id="showDeletePopUp" class="modal fade" tabindex="-1">
                    <div class="modal-dialog">
                      <div class="modal-content">
                        <div class="modal-header">
                          <!--begin::Close-->
                          <div aria-label="Close" class="btn btn-icon btn-sm btn-active-light-primary ms-2"
                               data-bs-dismiss="modal">
                            <span class="svg-icon svg-icon-2x"></span>
                          </div>
                          <!--end::Close-->
                        </div>

                        <div class="modal-body">
                          <h4 class="text-center">{{$t("txt41")}}</h4>
                        </div>

                        <div class="modal-footer">
                          <button class="btn btn-light" data-bs-dismiss="modal" type="button">{{$t("Close")}}</button>
                          <button class="btn btn-danger" data-bs-dismiss="modal" type="button"
                                  @click="deleteTrip(currentTripRequest.id)">{{$t("DeleteTrip")}}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <!-- end of trip delete modal -->

                </td>
              </tr>
            </template>
            </tbody>
            <!--end::Table body-->
          </table>
          <!--end::Table-->
        </div>
        <!--end::Table container-->
        <div>
          <v-calendar ref="calendar"
                    :from-date="new Date(new Date().setDate(new Date(this.start_date).getDate() - 32))" 
                    :rows="rows_number"
                    :columns=4 :attributes="calendarAttrs">
                    :from-date="new Date(new Date().setDate(new Date(this.start_date).getDate() - 32))" 
                    <!--:from-date="new Date(this.start_date.add(-30).days();)" :from-date="startOffsetdateString"/>-->
                    <template v-slot:footer>
                      <div class="bg-gray-100 text-center p-2 border-t rounded-b-lg">
                        <button class="btn btn-primary text-white font-medium px-2 py-1 rounded hover:bg-blue-600"
                          @click="resize">
                          {{ $t("Resize") }}
                        </button>
                      </div>
                    </template>
                  </v-calendar>
        </div>
      </div>
            
    </div>
  </div>

</template>


<script>
import {defineComponent, onMounted} from "vue";
import {setCurrentPageBreadcrumbs} from "@/core/helpers/breadcrumb";
import {getIllustrationsPath} from "@/core/helpers/assets";
import useUserService from "@/r_services/RService.js";
import * as bootstrap from "bootstrap";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import 'v-calendar/dist/style.css';

import {CountUp} from "@/assets/countUp";

export default defineComponent({
  name: "getting-started",
  data() {
    return {
      rows_number: 1,
      isEmployer: true,
      tableData1: [],
      tableData2: [],
      tripsData1: [],
      company_missing: false,
      invite_mail: "",
      modal: null,
      currentTripRequest: {},
      calendarAttrs: [],        
      colors: ['yellow', 'red', 'blue', 'green', "orange", "purple", "pink"],
    }
  },
  async mounted() {
    this.modal = new bootstrap.Modal(document.getElementById('kt_modal_1'));
    var that = this;
    useUserService.getUserData().then((data) => {
      that.isEmployer = data["type"] == "company";
      this.company_missing = data["company_details"] == null;
    });
    await useUserService.getAllEmployees().then((data) => {
      that.tableData1 = data || [];
    });
    await useUserService.getAllRequests().then((data) => {
      that.tableData2 = data || [];
    });
    useUserService.getTrips().then((data) => {
      that.tripsData1 = data || [];
      for (let i in data) {
        let col = this.rndElement(this.colors)
        this.calendarAttrs[i] = {
          ["highlight"]: {
            start: {color: col, fillMode: 'outline'},
            base: {color: col, fillMode: 'light'},
            end: {color: col, fillMode: 'outline'}
          }
        };
        this.calendarAttrs[i]["dates"] = {["start"]: new Date(data[i]["start_date"]), ["end"]: new Date(data[i]["end_date"])};
      };
    });
    console.log(this.tripsData1);
    const requestsCount = this.$refs.request;
    const employeesCount = this.$refs.employee;
    let countup1 = new CountUp(requestsCount, this.tableData2.length);
    let countup2 = new CountUp(employeesCount, this.tableData1.length);
    if (!countup1.error || !countup2.error) {
      countup1.start();
      countup2.start();
    }
  },
  methods: {
    resize() {
      //resize button
      if (this.rows_number == 2) {this.rows_number = 1;}
      else {this.rows_number = 2;}
    },
    rnd (a, b) {
      return Math.floor((b - a + 1) * Math.random()) + a
    },
    rndElement (arr) {
      return arr[this.rnd(0, arr.length - 1)]
    },
    send_invite() {
      this.modal.hide();
      useUserService.sendInvite({"email": this.invite_mail}).then((data) => {
        Swal.fire({
          text: "Successfully invited your employer!",
          icon: "success",
          buttonsStyling: false,
          confirmButtonText: "Ok, got it!",
          customClass: {
            confirmButton: "btn fw-bold btn-light-primary",
          },
        });
        this.company_missing = false;
      });
    },
    getTripData(item) {
      this.currentTripRequest = item;
    },
    deleteTrip(id_) {
      var that = this;
      useUserService.deleteTrip(id_).then((data) => {
        for (var idx in that.tripsData1) {
          if (that.tripsData1[idx]["id"] == id_) {
            that.tripsData1.splice(idx, 1);
            break;
          }
        }
      });
      // this.router.push({ name: "create_trip" });
    }
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Dashboard", []);
    });

    return {
      getIllustrationsPath,
    };
  },
});
</script>
