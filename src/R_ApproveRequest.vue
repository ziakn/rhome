<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        <!--begin::Header-->
        <div class="card-header border-0 pt-5">
          <h3 class="card-title align-items-start flex-column">
            <span class="card-label fw-bolder fs-3 mb-1">Trip request</span>
          </h3>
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
                  <th class="min-w-150px">Name</th>
                  <th class="min-w-140px">Status</th>
                  <th class="min-w-120px">Destination</th>
                  <th class="min-w-120px">Days</th>
                  <th class="min-w-120px">Risk</th>
                </tr>
              </thead>
              <!--end::Table head-->

              <!--begin::Table body-->
              <tbody>
                <template v-for="(item, index) in this.tableData1" :key="index">
                  <tr>
                    <td>
                      <router-link
                        :to="'/profile_employee/' + item.employee_details.id"
                        class="text-dark fw-bolder text-hover-primary fs-6"
                      >
                        {{ item.employee_details.name }}
                      </router-link>
                      <!--<a href="#" class="text-dark fw-bolder text-hover-primary fs-6" >{{ item.name }}</a >-->
                    </td>

                    <td>
                      {{ item.status }}
                    </td>

                    <td>
                      {{ item.destination_country }}
                      <span
                        class="text-muted fw-bold text-muted d-block fs-7"
                        >{{ item.destination_region }}</span
                      >
                    </td>

                    <td>
                      {{
                        Math.ceil(
                          (Date.parse(item.end_date) -
                            Date.parse(item.start_date)) /
                            (1000 * 60 * 60 * 24)
                        )
                      }}
                    </td>

                    <td class="text-dark fw-bolder fs-6">
                      <Ampel :verdict="item.verdict" />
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

        <div class="separator my-10"></div>

        <div class="d-flex flex-row px-8">
          <div class="d-flex flex-column w-450px">
            <h3>Trip information</h3>
            <p>
              <b>Destination</b>: {{ this.destination_region }},
              {{ this.destination_country }} from {{ this.start_date }} to
              {{ this.end_date }}.
            </p>
            <p><b>Amount of days</b>: {{ this.diffDays }}</p>
            <p><b>Time difference to HQ</b>: {{ this.tz_diff }}</p>
            <p><b>EU</b>: {{ this.is_eu }}</p>

            <div id="kt_docs_vistimeline_basic"></div>

            <br /><br />
            <h3>Assessment</h3>
            <p><b>Internal policy</b></p>
            <!--begin::Table container-->
            <div class="table-responsive">
              <!--begin::Table-->
              <table
                class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
              >
                <!--begin::Table body-->
                <tbody>
                  <template
                    v-for="(item, index) in this.table_internal_policy"
                    :key="index"
                  >
                    <tr>
                      <td>{{ item.key }}</td>
                      <td class="justify-end">
                        <Ampel :verdict="item.value" />
                      </td>
                    </tr>
                  </template>
                </tbody>
                <!--end::Table body-->
              </table>
              <!--end::Table-->
            </div>
            <!--end::Table container-->

            <p><b>Compliance risks</b></p>
            <!--begin::Table container-->
            <div class="table-responsive">
              <!--begin::Table-->
              <table
                class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
              >
                <!--begin::Table body-->
                <tbody>
                  <template
                    v-for="(item, index) in this.table_compliance_risks"
                    :key="index"
                  >
                    <tr>
                      <td>{{ item.key }}</td>
                      <td class="justify-end">
                        <Ampel :verdict="item.value" />
                      </td>
                    </tr>
                  </template>
                </tbody>
                <!--end::Table body-->
              </table>
              <!--end::Table-->
            </div>
            <!--end::Table container-->

            <p><b>Social security</b></p>
            <!--begin::Table container-->
            <div class="table-responsive">
              <!--begin::Table-->
              <table
                class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
              >
                <!--begin::Table body-->
                <tbody>
                  <template
                    v-for="(item, index) in this.table_social_security"
                    :key="index"
                  >
                    <tr>
                      <td>{{ item.key }}</td>
                      <td class="justify-end">
                        <Ampel :verdict="item.value" />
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

          <div class="d-flex flex-column flex-row-fluid">
            <svg id="mapviz"></svg
            ><!-- width="500" height="400"></svg>-->
          </div>
        </div>

        <div class="separator my-10"></div>

        <div class="d-flex flex-row px-8 flex-center flex-wrap">
          <p class="lead">
            Verdict.<br />
            <span v-if="verdict == 'RED'"
              >There are some red flags that may be an issue. You can still
              approve, however, it might be better to consult a
              professional.</span
            >
            <span v-if="verdict == 'ORANGE'"
              >There are some orange flags that may be an issue. You can still
              approve, however, it might be better to consult a
              professional.</span
            >
            <span v-if="verdict == 'GREEN'"
              >All clear! There are likely no issues that will arise in this
              case.</span
            >
          </p>
          <div class="flex-break"></div>
          <Ampel :verdict="verdict" :large="true" />
          <div class="flex-break"></div>
          <button
            type="button"
            class="btn btn-primary btn-success shadow mx-2 my-5"
            @click="approve"
          >
            Approve
          </button>
          <button
            type="button"
            class="btn btn-primary btn-success shadow mx-2 my-5"
            @click="consult"
          >
            Consult rhome experts
          </button>
        </div>

        <div class="w-lg-500px"></div>
        <!-- w-large -->
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";
import { useRouter } from "vue-router";
import useUserService from "@/r_services/RService.js";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import { Timeline } from "vis-timeline/standalone";
import Ampel from "@/Ampel.vue";
import * as d3 from "d3";
// import $ from 'jquery';

export default defineComponent({
  name: "create_trip",
  data() {
    return {
      verdict: "",
      risks: {},
      tz_diff: "",
      is_eu: "",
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
      startDate: null,
      endDate: null,
      table_internal_policy: [
        { "key": "-", "value": "-" }
      ],
      table_compliance_risks: [
        { "key": "-", "value": "-" }
      ],
      table_social_security: [
        { "key": "-", "value": "-" }
      ],
      header: [
        {
          name: "",
          key: "key",
          sortable: false,
        },
        {
          name: "",
          key: "value",
          sortable: false,
        },
      ],
    }
  },
  props: {
    id_: {
      default: -1,
    },
  },
  components: {
    Ampel,
  },
  created() {
    this.router = useRouter();
  },
  mounted() {
    const svg = d3.select("#mapviz").attr("viewBox", `-225 -225 450 450`), width = +svg.attr("width"), height = +svg.attr("height");
    const projection = d3.geoMercator().scale(70).center([0, 20]).translate([width / 2, height / 2]);

    useUserService.getRequest(this.id_).then((data) => {
      console.log(data);
      this.company_country = data["company_details"]["country"];
      this.destination_country = data["destination_country"];
      this.destination_region = data["destination_region"];
      this.selectClientMeetings = data["client_meetings"];
      this.selectPlaceTasksPerformance = data["place_tasks_performance"];
      this.selectCrossBorderCommute = data["cross_border_commute"];
      this.selectDestinationBefore = data["destination_before"];
      this.selectOtherCountry = data["other_country"];
      this.risks = data["risks"];
      this.tz_diff = data["tz_diff"];
      this.is_eu = "No";
      if (data["is_eu"]) {
        this.is_eu = "Yes"
      }
      this.verdict = data["verdict"];

      var that = this;
      d3.json("https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson").then(function (loadData) {
        let topo: any = loadData; // eslint-disable-line
        console.log(topo);
        var marker_coords = [];
        svg.append("g")
          .selectAll("path")
          .data(topo.features)
          .join("path")

          .attr("d", d3.geoPath()
            .projection(projection)
          )
          .attr("fill", function (d: any) {
            if (d.properties["name"] == that.destination_country || d.properties["name"] == that.company_country) {
              // console.log(d);
              var xsum = 0;
              var ysum = 0;
              var n = 0;
              var coords = [];
              if (d.geometry.type == "Polygon") {
                coords = d.geometry.coordinates[0];
              } else {
                coords = d.geometry.coordinates[0][0];
              }
              for (var tuple_idx in coords) {
                var tuple = coords[tuple_idx];
                xsum += tuple[0];
                ysum += tuple[1];
                n += 1;
              }
              var x = projection([xsum / n, ysum / n])![0]; // eslint-disable-line
              var y = projection([xsum / n, ysum / n])![1] - 1; // eslint-disable-line
              // @ts-expect-error "stop it."
              marker_coords.push([x, y]); // eslint-disable-line
              console.log(x);
              console.log(y);
              return "#2378ae";
            } else {
              return "#eef1fc";
            }
          })
          // .attr("fill", "#eef1fc")
          .attr('stroke', '#2378ae')
          .attr('stroke-width', '0.1');

        for (var idx in marker_coords) {
          var coord = marker_coords[idx];
          var x = coord[0];
          var y = coord[1];
          console.log(coord);
          svg.append('svg:image')
            .attr('x', x-6)
            .attr('y', y-11)
            .attr('width', 12)
            .attr('height', 12)
            .attr("xlink:href", "rhome_Logo_Pin_Verlauf.png")

          // @ ts-expect-error "stop it."
          // .attr({
          //   'xlink:href': 'rhome_Logo_Pin_Verlauf.png', 
          //   x: x,
          //   y: y,
          //   width: 100,
          //   height: 100
          // });

          // svg.append("svg:path")
          //   .attr("d", d3.geoPath()
          //     .projection(projection)
          //   )
          //   .attr("class", "marker")
          //   .attr("d", "M0,0l-8.8-17.7C-12.1-24.3-7.4-32,0-32h0c7.4,0,12.1,7.7,8.8,14.3L0,0z")
          //   .attr("transform", "translate(" + x + "," + y + ") scale(0)")
          //   .attr("fill", "#F1416C")
          //   .attr('stroke', 'white')
          //   .attr('stroke-width', '1.1')
          //   .transition()
          //   .delay(400)
          //   .duration(800)
          //   //.ease("elastic")
          //   .attr("transform", "translate(" + x + "," + y + ") scale(.375)");
        }
      });

      this.tableData1 = [data];
      this.table_internal_policy.length = 0;
      this.table_internal_policy.push.apply(this.table_internal_policy, [
        { "key": "Nationality", "value": this.risks['3.2'] },
        { "key": "Have signatory rights?", "value": this.risks['3.4'] },
        { "key": "Have leadership role?", "value": this.risks['3.5'] },
        { "key": "Have sales role?", "value": this.risks['3.6'] },
        { "key": "Trip duration", "value": this.risks['4.1'] },
        { "key": "Destination country allowed?", "value": this.risks['4.2'] },
      ]);

      this.table_compliance_risks.length = 0;
      this.table_compliance_risks.push.apply(this.table_compliance_risks, [
        { "key": "Destination country in EU/in our database?", "value": this.risks['4.2'] },
        { "key": "Client meetings in destination country?", "value": this.risks['4.3'] },
        { "key": "Place of tasks stay in company country?", "value": this.risks['4.4'] },
      ]);

      this.table_social_security.length = 0;
      this.table_social_security.push.apply(this.table_social_security, [
        { "key": "Cross-border commute?", "value": this.risks['4.5'] },
        { "key": "Previous visits to destination country in last 12 months", "value": this.risks['4.6'] },
        { "key": "Previous visits to other countries in the last 12 months", "value": this.risks['4.7'] },
      ]);

      var items = [
        { id: 1, content: "", start: data["start_date"], end: data["end_date"], type: "background" },
        { id: 2, content: this.destination_country, start: data["end_date"], type: "point" },
      ];
      var startOffset = new Date(data["start_date"]);
      var endOffset = new Date(data["end_date"]);
      startOffset.setDate(startOffset.getDate() - 30);
      endOffset.setDate(endOffset.getDate() + 30);
      var container = document.getElementById("kt_docs_vistimeline_basic");
      var timeline = new Timeline(container as HTMLElement, items, {
        "start": startOffset,
        "end": endOffset,
        "showWeekScale": true,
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
      useUserService.updateTrip({
        "id": this.id_,
        "start_date": this.startDate,
        "end_date": this.endDate,
        "duration": this.diffDays,
        "destination_country": this.destination_country,
        "destination_region": this.destination_region,
        "client_meetings": this.selectClientMeetings,
        "place_tasks_performance": this.selectPlaceTasksPerformance,
        "cross_border_commute": this.selectCrossBorderCommute,
        "destination_before": this.selectDestinationBefore,
        "other_country": this.selectOtherCountry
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
      useUserService.updateRequestStatus({ "status": status_, "id": this.id_ }).then((data) => {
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
    }
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Approve trip request", []);
    });

    return {
      getIllustrationsPath,
    };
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
</style>