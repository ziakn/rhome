<template>
  <div class="card" v-if="!error">
    <router-link
      :to="'/edit_trip/' + this.id_"
      class="btn btn-icon btn-primary shadow mx-5 my-5"
      style="position: absolute; right: 5px"
    >
      <span class="svg-icon svg-icon-1">
        <inline-svg src="/media/icons/duotune/art/art005.svg" />
      </span>
    </router-link>

    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        <div class="d-flex flex-row px-8">
            <div class="d-flex flex-column w-450px">
                <h3>{{$t("TripInformation")}}</h3>
                <p><b>{{$t("Destination")}}</b>: {{ this.destination_region }}, {{ this.destination_country }} {{$t("from")}} {{ this.start_date }} {{$t("")}}to {{ this.end_date}}.</p>
                <p><b>{{$t("Amountofdays")}}</b>: {{ this.diffDays }}</p>

            <div id="kt_docs_vistimeline_basic"></div>
          </div>

          <div class="d-flex flex-column flex-row-fluid">
            <Map
              ref="map"
              :arrowsBetweenCountries="true"
              :strokeWidth="0.8"
              :stroke="'#000'"
            />
          </div>
        </div>

        <div class="separator my-10"></div>

        <div class="w-lg-500px"></div>
        <!-- w-large -->

        <div
          class="card text-left"
          :class="widgetClasses"
          style="max-width: 700px; margin: 0px auto"
        >
          <div class="card-header border-0 flex-column">
            <h3 class="fw-bolder text-dark">{{$t("Status")}}: {{ $t(status_) }}</h3>
            <p v-if="status_ == 'Pending' ||status_ == 'Consultation'">{{$t("txt108")}}.</p>
            <p v-else>{{$t("txt107")}}</p>
          </div>
          
        </div>

        <div class="separator mb-10"></div>

        <div
          class="card text-left"
          :class="widgetClasses"
          style="max-width: 700px; margin: 0px auto"
        >
          <div class="card-header border-0 flex-column mb-10">
            <h3 class="fw-bolder text-dark">{{$t("workingArea")}}: {{ $t(`${this.working_area}`) }}</h3>
            <h3 class="fw-bolder text-dark mt-5">{{$t("lineManager")}}? {{ this.manager_check }}</h3>
            <h3 v-if="`${(this.manager_check)}` == 'yes'" class="fw-bolder text-dark mt-5">{{$t("managerEmail")}}: {{ this.manager_email }}</h3>
          </div>
        </div>
        
        <div class="separator mb-10"></div>

        <R_Checklist :tripid="id_" />
        <div class="separator my-10"></div>
        <div
          class="card text-left"
          :class="widgetClasses"
          style="max-width: 700px; margin: 0px auto"
        >
          <div class="card-header border-0 flex-column">
            <h3 class="fw-bolder text-dark">Documents</h3>
            <br/>
            <R_UploadedFiles :tripid="id_" />
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="card" v-else>
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        You are logged in with an invalid account type. Please sign out and log in again.
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { useRouter } from "vue-router";
import useUserService from "@/r_services/RService.js";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import { Timeline } from "vis-timeline/standalone";
import R_Checklist from "@/R_Checklist.vue";
import Map from "@/Map.vue";
import R_UploadedFiles from "@/R_UploadedFiles.vue";
// import $ from 'jquery';


export default defineComponent({
  name: "create_trip",
  components: { R_Checklist, Map, R_UploadedFiles },
  data() {
    return {
      error: false,
      tableData1: [],
      router: {},
      diffDays: 0,
      company_country: "",
      destination_country: "",
      destination_region: "",
      selectClientMeetings: "No",
      selectPlaceTasksPerformance: "No",
      selectCrossBorderCommute: "No",
      selectDestinationBefore: "No",
      selectOtherCountry: "No",
      status_: "",
      startDate: null,
      endDate: null,
      working_area:"",
      manager_check: "",
      manager_email: ""
    };
  },
  props: {
    id_: {
      default: -1,
    },
  },
  created() {
    this.router = useRouter();
  },
  mounted() {
    var kt_container2 = document.getElementById("kt_docs_vistimeline_basic");
    if (kt_container2 != null) {
      kt_container2.innerHTML = "";
    }

    useUserService.getTrip(this.id_).then((data) => {
      console.log(data);
      if (Object.keys(data).length === 0) {
        this.error = true;
        this.status_ = "You are logged in with an invalid account type. Please sign out and log in again.";
        return;
      }

      this.company_country = data["company_country"];
      this.destination_country = data["destination_country"];
      this.destination_region = data["destination_region"];
      this.selectClientMeetings = data["client_meetings"];
      this.selectPlaceTasksPerformance = data["place_tasks_performance"];
      this.selectCrossBorderCommute = data["cross_border_commute"];
      this.selectDestinationBefore = data["destination_before"];
      this.selectOtherCountry = data["other_country"];
      this.status_ = data["status"];
      this.working_area  =data["working_area"]
      this.manager_check = data["manager_check"]
      this.manager_email = data["manager_email"]

      this.$refs.map.load([this.destination_country, this.company_country], "");

      this.tableData1 = [data];

      var items = [
        {
          id: 1,
          content: "",
          start: data["start_date"],
          end: data["end_date"],
          type: "background",
        },
        {
          id: 2,
          content: this.destination_country,
          start: data["end_date"],
          type: "point",
        },
      ];
      var startOffset = new Date(data["start_date"]);
      var endOffset = new Date(data["end_date"]);
      startOffset.setDate(startOffset.getDate() - 30);
      endOffset.setDate(endOffset.getDate() + 30);
      var container = document.getElementById("kt_docs_vistimeline_basic");
      new Timeline(container, items, {
        start: startOffset,
        end: endOffset,
        showWeekScale: true,
        // "timeAxis": {"scale": "week"}
      });

      this.start_date = data["start_date"];
      this.end_date = data["end_date"];

      var end = Date.parse(data["end_date"]);
      var start = Date.parse(data["start_date"]);
      const diffTime = Math.abs(end - start);
      this.diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    });
  },
  methods: {
    submit() {
      var that = this;
      useUserService
        .updateTrip({
          id: this.id_,
          start_date: this.startDate,
          end_date: this.endDate,
          duration: this.diffDays,
          destination_country: this.destination_country,
          destination_region: this.destination_region,
          client_meetings: this.selectClientMeetings,
          place_tasks_performance: this.selectPlaceTasksPerformance,
          cross_border_commute: this.selectCrossBorderCommute,
          destination_before: this.selectDestinationBefore,
          other_country: this.selectOtherCountry,
        })
        .then((data) => {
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
          } else {
            Swal.fire({
              text: "Successfully updated trip!",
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
    },
    setStatus(status_) {
      var that = this;
      useUserService
        .updateRequestStatus({ status: status_, id: this.id_ })
        .then((data) => {
          console.log(data);
          Swal.fire({
            text: "Successfully updated request status!",
            icon: "success",
            buttonsStyling: false,
            confirmButtonText: "Ok, got it!",
            customClass: {
              confirmButton: "btn fw-bold btn-light-primary",
            },
          }).then(function () {
            that.router.push({ name: "dashboard_employer_list_requests" });
          });
        });
    },
    approve() {
      this.setStatus("Approved");
    },
    consult() {
      this.setStatus("Consultation");
    },
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Trip request", []);
    });
  },
});
</script>
<style>
.r_table {
  display: flex;
  align-items: center;
}
.r_table .form-check {
  margin-left: 5px;
}
.text-end {
  display: flex;
}
.justify-end {
  display: flex;
  justify-content: flex-end;
}
.flex-break {
  flex-basis: 100%;
  height: 0;
}

.mt-5 {
  margin-top: 5px;
}
.mb-10{
  margin-bottom: 10px;
}
</style>
