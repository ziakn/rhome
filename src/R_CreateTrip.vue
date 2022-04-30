<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">

        <!--begin::Form-->
        <form class="form w-lg-500px mx-auto" id="kt_stepper_example_basic_form">

            <!--begin::Step 1-->
            <div class="flex-column current" data-kt-stepper-element="content">
                <div class="fv-row mb-10">
                    <label class="form-label">Pick the date range of your trip</label><br>
                    <input class="form-control form-control-solid" placeholder="Pick date range" id="kt_daterangepicker_1"/>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">Duration (days)</label>
                    <input v-model="this.diffDays" readonly type="number" class="form-control form-control-solid" name="duration"/>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">Destination country</label>
                    <!--<input v-model="destination_country" type="text" class="form-control form-control-solid" name="destination_country"/>-->

                    <select
                      class="form-control form-select form-control-solid"
                      name="destination_country"
                      data-control="select2"
                      data-placeholder="Select country..."
                      id="countryselect"
                      v-model="destination_country"
                      @change="wtf"
                    >
                      <option></option>
                    </select>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">Destination region or city</label>
                    <input type="text" class="form-control form-control-solid" name="destination_region" v-model="destination_region"/>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">Will you have meetings with local clients in the destination country?</label><br>
                    <el-select v-model="selectClientMeetings" placeholder="Select..." name="client_meetings">
                      <el-option label="Yes" value="yes">Yes</el-option>
                      <el-option label="No" value="no">No</el-option>
                    </el-select>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">Will the place of tasks performance stay in the country of the company? ({{ company_country }})</label><br>
                    <el-select v-model="selectPlaceTasksPerformance" placeholder="Select..." name="place_tasks_performance">
                      <el-option label="Yes" value="yes">Yes</el-option>
                      <el-option label="No" value="no">No</el-option>
                    </el-select>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">Is this a cross-border commute?</label><br>
                    <el-select v-model="selectCrossBorderCommute" placeholder="Select..." name="cross_border_commute">
                      <el-option label="Yes" value="yes">Yes</el-option>
                      <el-option label="No" value="no">No</el-option>
                      <el-option label="I don't know" value="dont_know">I don't know</el-option>
                    </el-select>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">How many days (including vacations) have you been to {{ destination_country || 'the destination country' }} before in the last 12 months?</label><br>
                    <input type="number" class="form-control form-control-solid" name="destination_before" v-model="destination_before"/>
                </div>

                <div class="fv-row mb-10">
                    <label class="form-label">How many days (including vacations) have you been in another country in the last 12 months?</label><br>
                    <input type="number" class="form-control form-control-solid" name="other_country" v-model="other_country"/>
                </div>

            </div>
            <!--begin::Step 1-->

            <!--begin::Actions-->
            <div class="d-flex flex-center">
                <!--begin::Wrapper-->
                <div>
                    <button type="button" class="btn btn-secondary mx-2" @click="back">
                        Back
                    </button>
                    <button type="button" class="btn btn-primary" data-kt-stepper-action="submit" @click="submit">
                        <span class="indicator-label">
                            Submit
                        </span>
                        <span class="indicator-progress">
                            Please wait... <span class="spinner-border spinner-border-sm align-middle ms-2"></span>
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
    });

    var that = this;
    /* eslint-disable */
    // @ts-expect-error
    $("#kt_daterangepicker_1").daterangepicker( // eslint-disable-line
      {
        opens: 'left'
      }, function(start, end, label) {
        console.log(start);
        console.log(start - end);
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
    }
  },
  methods: { 
    wtf(evt) {
      console.log(evt);
    },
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
        "other_country": this.other_country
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
