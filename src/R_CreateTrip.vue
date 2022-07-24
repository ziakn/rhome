<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">

        <!--begin::Form-->
        <form class="form w-lg-500px mx-auto" id="kt_stepper_example_basic_form">

            <!--begin::Step 1-->
            <div class="flex-column current" data-kt-stepper-element="content">
                <div class="fv-row mb-10">
                    <label class="form-label">{{$t("txt24")}}</label><br>
                    <input class="form-control form-control-solid" placeholder="Pick date range" id="kt_daterangepicker_1"/>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">{{$t("txt25")}}</label>
                    <input v-model="this.diffDays" readonly type="number" class="form-control form-control-solid" name="duration"/>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">{{$t("txt26")}}</label>
                    <!--<input v-model="destination_country" type="text" class="form-control form-control-solid" name="destination_country"/>-->

                    <select
                      class="form-control form-select form-control-solid"
                      name="destination_country"
                      data-control="select2"
                      data-placeholder="Select country..."
                      id="countryselect"
                      v-model="destination_country"
                    >
                      <option></option>
                    </select>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">{{$t("txt27")}}</label>
                    <input type="text" class="form-control form-control-solid" name="destination_region" v-model="destination_region"/>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">{{$t("txt28")}}</label><br>
                    <el-select v-model="selectClientMeetings" placeholder="Select..." name="client_meetings">
                      <el-option label="Yes" value="yes">{{$t("Yes")}}</el-option>
                      <el-option label="No" value="no">{{$t("No")}}</el-option>
                    </el-select>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">{{$t("txt28_1")}} ({{ company_country }})</label><br>
                    <el-select v-model="selectPlaceTasksPerformance" placeholder="Select..." name="place_tasks_performance">
                      <el-option label="Yes" value="yes">{{$t("Yes")}}</el-option>
                      <el-option label="No" value="no">{{$t("No")}}</el-option>
                    </el-select>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">{{$t("txt29")}}</label><br>
                    <el-select v-model="selectCrossBorderCommute" placeholder="Select..." name="cross_border_commute">
                      <el-option label="Yes" value="yes">{{$t("Yes")}}</el-option>
                      <el-option label="No" value="no">{{$t("No")}}</el-option>
                      <el-option label="I don't know" value="dont_know">{{$t("txt31")}}</el-option>
                    </el-select>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">{{$t("txt32")}} {{ destination_country || 'the destination country' }} {{$t("txt34")}}</label><br>
                    <input type="number" class="form-control form-control-solid" name="destination_before" v-model="destination_before"/>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">{{$t("txt33")}}</label><br>
                    <input type="number" class="form-control form-control-solid" name="other_country" v-model="other_country"/>
                </div>
                <div class="fv-row mb-10">
                    <label class="form-label">{{$t("quest1")}}</label><br>
                    <input class="mt-2" type="radio" id="ans1" v-model="working_area" value="ans1">
                    <label class="ml-5" for="html">{{$t("ans1")}}</label><br/>
                    <input class="mt-2" type="radio" id="ans2" v-model="working_area" value="ans2">
                    <label class="ml-5" for="html">{{$t("ans2")}}</label><br/>
                    <input class="mt-2" type="radio" id="ans3" v-model="working_area" value="ans3">
                    <label class="ml-5" for="html">{{$t("ans3")}}</label><br/>
                    <input class="mt-2" type="radio" id="ans4" v-model="working_area" value="ans4">
                    <label class="ml-5" for="html">{{$t("ans4")}}</label><br/>
                    <input class="mt-2" type="radio" id="ans5" v-model="working_area" value="ans5">
                    <label class="ml-5" for="html">{{$t("ans5")}}</label><br/>
                </div>
                <div class="fv-row mb-10">
                    <label class="form-label">{{$t("quest2")}}</label><br>
                    <el-select v-model="manager_check" placeholder="Select..." name="manager_check">
                      <el-option data-bs-target="#showMangerEmail"
                            data-bs-toggle="modal" href="#"
                            label="Yes" value="yes">{{$t("Yes")}}</el-option>
                      <el-option label="No" value="no">{{$t("No")}}</el-option>
                    </el-select>
                </div>

                 <!-- email modal -->

                  <div id="showMangerEmail" class="modal fade" tabindex="-1">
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
                          <label class="form-label">{{$t("txt110")}}</label><br>
                          <input type="email" class="form-control form-control-solid" name="manager_email" v-model="manager_email"/>
                        </div>

                        <div class="modal-footer">
                          <button class="btn btn-light" data-bs-dismiss="modal" type="button">{{$t("Close")}}</button>
                          <button class="btn btn-danger" data-bs-dismiss="modal" type="button">Submit
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <!-- end of trip delete modal -->
            </div>
            <!--begin::Step 1-->

            <!--begin::Actions-->
            <div class="d-flex flex-center">
                <!--begin::Wrapper-->
                <div>
                    <button type="button" class="btn btn-secondary mx-2" @click="back">
                        {{$t("Back")}}
                    </button>
                    <button type="button" class="btn btn-primary" data-kt-stepper-action="submit" @click="submit">
                        <span class="indicator-label">
                            {{$t("Submit")}}
                        </span>
                        <span class="indicator-progress">
                            {{$t("txt35")}} <span class="spinner-border spinner-border-sm align-middle ms-2"></span>
                        </span>
                    </button>
                </div>
                <!--end::Wrapper-->
            </div>
            <!--end::Actions-->
        </form>
        <!--end::Form-->

      </div>

    </div>
  </div>
</template>

<script>
/* global $ */
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";
import { useRouter } from "vue-router";
import useUserService from "@/r_services/RService.js";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
// import $ from 'jquery';
// import select2 from 'select2';

export default defineComponent({
  name: "create_trip",
  components: {
    // Datatable,
  },
  created() {
    this.router = useRouter();
  },
  mounted() {
    useUserService.getCountries().then((data) => {
      var el = document.querySelector("#countryselect");
      for (var i in data) {
        var option = document.createElement("option");
        option.text = data[i];
        el.add(option);
      }
    });

    $('#countryselect').select2();
    // $('#countryselect').on('select2:select', function (e) {
    //     this.destination_country_real = e.currentTarget.value;
    // });

    useUserService.getUserData().then((data) => {
      if (data["company_details"] != null) {
        this.company_country = data["company_details"]["country"];
      }
      if (data["type"] == 'self_employed') {
        this.self_employed = true;
      }
    });

    var that = this;
    /* eslint-disable */
    // @ts-expect-error
    $("#kt_daterangepicker_1").daterangepicker( // eslint-disable-line
      {
        opens: 'left'
      }, function(start, end, label) {
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        that.diffDays = diffDays;
        console.log("A new date selection was made: " + start.format('YYYY-MM-DD') + ' to ' + end.format('YYYY-MM-DD'));
        that.startDate = start.format('YYYY-MM-DD');
        that.endDate = end.format('YYYY-MM-DD');
      }
    );
    /* eslint-enable */
  },
  data() {
    return {
      router: {},
      diffDays: 0,
      company_country: "",
      destination_country: "",
      self_employed: false,
      // destination_country_real: "",
      destination_region: "",
      destination_before: 0,
      other_country: 0,
      selectClientMeetings: "No",
      selectPlaceTasksPerformance: "No",
      selectCrossBorderCommute: "No",
      selectDestinationBefore: "No",
      selectOtherCountry: "No",
      startDate: null,
      endDate: null,
      working_area: "",
      manager_check: "No",
      manager_email: null
    }
  },
  methods: {
    submit() {
      var that = this;
      useUserService.createTrip({
        "start_date": this.startDate,
        "end_date": this.endDate,
        "duration": this.diffDays,
        "destination_country": $("#select2-countryselect-container").text(),  // just wow. what an amazingly hacky code, it's like wow. just wow.
        "destination_region": this.destination_region,
        "client_meetings": this.selectClientMeetings,
        "place_tasks_performance": this.selectPlaceTasksPerformance,
        "cross_border_commute": this.selectCrossBorderCommute,
        "destination_before": this.destination_before,
        "other_country": this.other_country,
        "is_self_employed": this.self_employed,
        "working_area": this.working_area,
        "manager_check": this.manager_check,
        "manager_email":this.manager_email

      }).then((data) => {
        console.log(data);
        if ("error" in data) {
          Swal.fire({
            text: "Could not save trip: " + data["error"],
            icon: "error",
            buttonsStyling: false,
            confirmButtonText: "Ok.",
            customClass: {
              confirmButton: "btn fw-bold btn-light-primary",
            },
          });
        } else if ("info" in data) {
          Swal.fire({
            text: data["info"],
            icon: "info",
            buttonsStyling: false,
            confirmButtonText: "Ok.",
            customClass: {
              confirmButton: "btn fw-bold btn-light-primary",
            },
          }).then(function () {
            that.router.push({ name: "dashboard" });
          });
        } else {
          Swal.fire({
            text: "Successfully added trip!",
            icon: "success",
            buttonsStyling: false,
            confirmButtonText: "Ok, got it!",
            customClass: {
              confirmButton: "btn fw-bold btn-light-primary",
            },
          }).then(function () {
            that.router.push({ name: "dashboard" });
          });
        }
      });
    },
    back() {
      this.router.push({ name: "dashboard" });
    }
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Create Trip", []);
    });

    return {
      getIllustrationsPath,
    };
  },
});
</script>
<style>
.ml-5 {
  margin-left: 5px;
}

.mt-5{
  margin-top: 2px;
}
</style>
