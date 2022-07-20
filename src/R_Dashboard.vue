<template>

  <div v-if="this.isEmployer || this.isSelfEmployed " class="row g-5 g-xl-8 mb-8">
    <DashboardCount
        :count="this.isSelfEmployed ? this.tripsData1.length : this.tableData2.length"
        bg-color="bg-success"
        svg-path="/media/icons2/stockholm/Map/Compass.svg"
        :titlei18n="!this.isSelfEmployed ?  'Requests' : 'Assessments'"
        to-route="/list_requests"
    />

    <DashboardCount
        :count="this.tableData1.length"
        bg-color="bg-primary"
        v-if="!this.isSelfEmployed"
        svg-path="/media/icons2/stockholm/General/User.svg"
        titlei18n="Employees"
        to-route="/list_employees"
    />

    <DashboardCount
        bg-color="bg-warning"
        count="-"
        svg-path="/media/icons/duotune/graphs/gra001.svg"
        titlei18n="Statistics"
        to-route="/trips/statistics"
    />
  </div>

  <div v-if="this.isEmployer" class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">
        <h2 class="fs-2x fw-bolder mb-10">{{ $t("WelcomeRhome") }}</h2>

        <p class="text-gray-400 fs-5 fw-bold mb-13">
          <span>{{ $t("txt36") }}</span>
        </p>
      </div>
    </div>
  </div>

  <div id="kt_modal_1" class="modal fade" tabindex="-1">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">{{ $t("txt37") }}</h5>
          <div aria-label="Close" class="btn btn-icon btn-sm btn-active-light-primary ms-2" data-bs-dismiss="modal">
            <span class="svg-icon svg-icon-2x"></span>
          </div>
        </div>
        <div class="modal-body">
          <div class="fv-row mb-10">
            <label class="form-label">{{ $t("txt38") }}</label><br>
            <input v-model="invite_mail" class="form-control form-control-solid" placeholder="E-Mail address"
                   type="email"/>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-primary" type="button" @click="send_invite">{{ $t("SendInvite") }}</button>
        </div>
      </div>
    </div>
  </div>


  <div v-if="!this.isEmployer " class="card">

    <!--end: List Widget 5-->
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10 flex-center">
        <h2 class="fs-2x fw-bolder mb-10">{{ $t("WelcomeRhome") }}</h2>










<div class="accordion accordion-icon-toggle" id="kt_accordion">
          <div class="accordion-item" >
            <h2 class="accordion-header" id="header_tutorial_information">
              <button
                class="accordion-button fs-4 fw-bold"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#body_tutorial_information"
                aria-expanded="true"
                aria-controls="body_tutorial_information"
              >
                {{$t("tutorial")}}
              </button>
            </h2>
            <div
              id="body_tutorial_information"
              class="accordion-collapse collapse show"
              aria-labelledby="header_tutorial_information"
            >
              <div class="accordion-body">
                <!--begin::Body-->
                <div class="card-body py-3">
                    <div class="card text-left" v-if="!this.isSelfEmployed">
                      <div class="card-body pt-5 pb-15" style="margin: 0 auto; text-align: left!important;">
                        <p class="pb-3" style="margin-left: 70px;">{{ $t("employeetutorial0") }}</p>

                        <div class="timeline-label" style="margin: 0 auto;">
                          <div class="timeline-item">
                            <div class="timeline-label fw-bolder text-gray-800 fs-6"></div>
                            <div class="timeline-badge">
                              <i class="fa fa-genderless text-primary fs-1"></i>
                            </div>
                            <div class="fw-mormal timeline-content fw-bolder text-gray ps-3">
                              {{ $t("employeetutorial1") }}
                            </div>
                          </div>

                          <div class="timeline-item">
                            <div class="timeline-label fw-bolder text-gray-800 fs-6"></div>
                            <div class="timeline-badge">
                              <i class="fa fa-genderless text-primary fs-1"></i>
                            </div>
                            <div class="timeline-content d-flex">
                            <span class="fw-bolder text-gray-800 ps-3">
                              {{ $t("employeetutorial2") }}
                            </span>
                            </div>
                          </div>

                          <div class="timeline-item">
                            <div class="timeline-label fw-bolder text-gray-800 fs-6"></div>
                            <div class="timeline-badge">
                              <i class="fa fa-genderless text-primary fs-1"></i>
                            </div>
                            <div class="timeline-content fw-bolder text-gray-800 ps-3">
                              {{ $t("employeetutorial3") }}
                            </div>
                          </div>

                          <div class="timeline-item">
                            <div class="timeline-label fw-bolder text-gray-800 fs-6"></div>
                            <div class="timeline-badge">
                              <i class="fa fa-genderless text-primary fs-1"></i>
                            </div>
                            <div class="timeline-content fw-mormal fw-bolder text-gray ps-3">
                              {{ $t("employeetutorial4") }}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                </div>
                <!--begin::Body-->
              </div>
            </div>
          </div>
          <!-- According section to show the files -->
          <div class="accordion-item" >
            <h2 class="accordion-header" id="header_trip_files">
              <button
                class="accordion-button fs-4 fw-bold"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#body_trip_files"
                aria-expanded="true"
                aria-controls="body_trip_files"
              >
              {{ $t("trip") }}
              </button>
            </h2>
            <div
              id="body_trip_files"
              class="accordion-collapse collapse show"
              aria-labelledby="header_trip_files"
            >
              <div class="accordion-body">
                <!--begin::Body-->
                <div class="card-body py-3">

        <div
            v-if="company_missing && !this.isSelfEmployed"
            class="alert alert-dismissible bg-light-danger border border-danger border-dashed d-flex flex-column flex-sm-row w-100 p-5 mt-10"
        >
          <span class="svg-icon svg-icon-2hx svg-icon-danger me-4 mb-5 mb-sm-0">
            <inline-svg src="media/icons/duotune/general/gen048.svg"/>
          </span>
          <div class="d-flex flex-column pe-0 pe-sm-10">
            <span>
              {{ $t("txt39") }}
              <button
                  class="btn btn-outline btn-outline-dashed btn-outline-primary btn-active-light-primary btn-sm mx-5 mb-1"
                  data-bs-target="#kt_modal_1" data-bs-toggle="modal"
              >
                {{ $t("txt40") }}
              </button>
            </span>
          </div>
          <button class="position-absolute position-sm-relative m-2 m-sm-0 top-0 end-0 btn btn-icon ms-sm-auto"
                  data-bs-dismiss="alert"
                  type="button">
            <i class="bi bi-x fs-1 text-danger"></i>
          </button>
        </div>


        <router-link v-if="!company_missing || this.isSelfEmployed" to="/create_trip">
          <button v-if="!this.isEmployer" class="btn btn-success er fs-6 px-8 py-4 shadow mt-0 mb-10" type="button">
            {{ $t("CreateTrip") }}
          </button>
        </router-link>
        <div v-else>
          <button v-if="!this.isEmployer" class="btn btn-success er fs-6 px-8 py-4 shadow mt-0 mb-10" disabled
                  type="button">
            {{ $t("CreateTrip") }}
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
              <th class="min-w-150px text-start">{{ $t("Destination") }}</th>
              <th class="min-w-140px">{{ $t("StartDate") }}</th>
              <th class="min-w-120px">{{ $t("EndDate") }}</th>
              <th class="min-w-140px">{{ $t("Status") }}</th>
              <th class="min-w-100px text-end">{{ $t("Actions") }}</th>
            </tr>
            </thead>
            <!--end::Table head-->

            <!--begin::Table body-->
            <tbody>
            <template v-for="(item, index) in this.tripsData1" :key="index">
              <tr>
                <td class="text-start">
                  <router-link :to="'/trip/' + item.id" class="text-dark fw-bolder text-hover-primary fs-6"
                               v-bind:style="{color: calendarAttrs[index].highlight.base.color + '!important'}">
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
                          <h4 class="text-center">{{ $t("txt41") }}</h4>
                        </div>

                        <div class="modal-footer">
                          <button class="btn btn-light" data-bs-dismiss="modal" type="button">{{ $t("Close") }}</button>
                          <button class="btn btn-danger" data-bs-dismiss="modal" type="button"
                                  @click="deleteTrip(currentTripRequest.id)">{{ $t("DeleteTrip") }}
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


                </div>
              </div>
            </div>

          </div>
          <!-- end of accordion item -->
          <div class="accordion-item">
            <h2 class="accordion-header" id="header_calendar">
              <button
                class="accordion-button fs-4 fw-bold"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#body_calendar"
                aria-expanded="true"
                aria-controls="body_calendar"
              >
                {{$t("calendar")}}
              </button>
            </h2>
            <div
              id="body_calendar"
              class="accordion-collapse collapse show"
              aria-labelledby="header_calendar"
            >
              <div class="accordion-body">
                <div class="card-body py-3">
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
            </div>
          </div>

      </div>
    </div>
  </div>
</template>

<script>
import {defineComponent, onMounted} from "vue";
import {setCurrentPageBreadcrumbs} from "@/core/helpers/breadcrumb";
import useUserService from "@/r_services/RService.js";
import * as bootstrap from "bootstrap";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import 'v-calendar/dist/style.css';
import DashboardCount from "@/components/DashboardCount";

export default defineComponent({
  name: "getting-started",
  components: {DashboardCount},
  data() {
    return {
      rows_number: 1,
      isEmployer: true,
      isSelfEmployed: false,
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
      that.isSelfEmployed = data["type"] == "self_employed";
      this.company_missing = data["company_details"] == null;
    });
    await useUserService.getAllEmployees().then((data) => {
      that.tableData1 = data || [];
    });
    await useUserService.getAllRequests().then((data) => {
      that.tableData2 = data || [];
    });
    useUserService.getTrips().then((data) => {
      console.log('aile ko data', data);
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
        this.calendarAttrs[i]["dates"] = {
          ["start"]: new Date(data[i]["start_date"]),
          ["end"]: new Date(data[i]["end_date"])
        };
      }
      ;
    });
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
    rndElement(arr) {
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
    }
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Dashboard", []);
    });
  },
});
</script>
