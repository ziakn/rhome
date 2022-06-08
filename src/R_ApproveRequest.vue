<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
             <ul class="nav nav-tabs nav-line-tabs mb-5 fs-6">
            <li class="nav-item">
                <a class="nav-link" data-bs-toggle="tab" href="#trip_information">Trip information</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" data-bs-toggle="tab" href="#assesment">Assessment</a>
            </li>
        </ul>
         <div class="tab-content" id="myTabContent">
       

            <div class="tab-pane fade" id="trip_information" role="tabpanel">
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
              <div class="d-flex flex-row px-8">
          <div class="d-flex flex-column w-450px">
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


          </div>
        </div>
            </div>


 <div class="tab-pane fade" id="assesment" role="tabpanel">
   <div class="d-flex flex-row px-8">
          <div class="d-flex flex-column w-450px">

            <br /><br />
            <p style="position:relative" class="mt-6">
                <span style="position:absolute;right:0px;top:-0px;cursor:pointer">
                    <a class=""
                      data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right"
                      tabindex="0"
                      data-bs-trigger="focus"
                      title="More on the assessment"
                      data-bs-content="This section verifies that the destination fulfills internal policy rules. In general, having multiple nationalities is an orange case. Having signatory rights, a leadership position or a sales role is always a red case that has to be assessed in-depth. Further, it is checked whether the country is allowed in case the company does not allow certain destinations."
                    >
                      More
                    </a>
                    <!--<button class="btn btn-outline btn-outline-dashed btn-outline-primary btn-active-light-primary btn-sm"
                      data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right" title="Popover on right"
                      data-bs-content="CONTENT"
                    >
                      More
                    </button>-->
                </span>
                <b>Internal policy</b>
            </p>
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

            <p style="position:relative" class="mt-6">
                <span style="position:absolute;right:0px;top:-0px;cursor:pointer">
                    <a class=""
                      data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right"
                      tabindex="0"
                      data-bs-trigger="focus"
                      title="More on the assessment"
                      data-bs-content="This section verifies that the destination fulfills compliance rules. Firstly, not having the destination country in our database is a red case that requires manual review. Secondly, having client meetings and tasks in the destination countries is a potential issue."
                    >
                      More
                    </a>
                    <!--<button class="btn btn-outline btn-outline-dashed btn-outline-primary btn-active-light-primary btn-sm"
                      data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right" title="Popover on right"
                      data-bs-content="CONTENT"
                    >
                      More
                    </button>-->
                </span>
                <b>Compliance risks</b>
            </p>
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

            <p style="position:relative" class="mt-6">
                <span style="position:absolute;right:0px;top:-0px;cursor:pointer">
                    <a class=""
                      tabindex="0"
                      data-bs-trigger="focus"
                      title="More on the assessment"
                      data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right"
                      data-bs-content="This section verifies that the destination fulfills rules in the context of social security. For instance, having been in the destination (or a different) country in the last 12 months for a certain time period is a potential risk that needs to be reviewed. Having a cross-border commute also needs to be checked in terms of social security rules that may apply."
                    >
                      More
                    </a>
                    <!--<button class="btn btn-outline btn-outline-dashed btn-outline-primary btn-active-light-primary btn-sm"
                      data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right" title="Popover on right"
                      data-bs-content="CONTENT"
                    >
                      More
                    </button>-->
                </span>
                <b>Social security</b>
            </p>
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
            <svg id="mapviz"></svg><!-- width="500" height="400"></svg>-->

            <div v-if="this.table_infos.length > 0" class="px-8">
              <p style="position:relative" class="mt-6">
                <span style="position:absolute;right:0px;top:-0px;cursor:pointer">
                    <a class=""
                      data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right"
                      tabindex="0"
                      data-bs-trigger="focus"
                      title="Supporting information"
                      data-bs-content="This section lists a set of further points to consider when taking this trip."
                    >
                      More
                    </a>
                </span>
                <b>Further points to consider</b>
              </p>
              <!--begin::Table container-->
              <div class="table-responsive">
                <!--begin::Table-->
                <table
                  class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
                >
                  <!--begin::Table body-->
                  <tbody>
                    <template
                      v-for="(item, index) in this.table_infos"
                      :key="index"
                    >
                      <tr>
                        <td>{{ item }}</td>
                      </tr>
                    </template>
                  </tbody>
                  <!--end::Table body-->
                </table>
                <!--end::Table-->
              </div>
              <!--end::Table container-->
            </div>

            <div class="px-8 mt-5">
              <p><b>A1 Certificate / A1 Bescheinigung</b></p>
              <button
                type="button"
                class="btn btn-primary btn-success shadow mx-2 mb-5"
                @click="requesta1"
                :disabled="a1status == 'Request'"
              >
                Request A1 certificate
              </button>
                  <br>
              <span v-if="a1status == 'Request'">Certificate was requested.</span>
              <span v-if="a1status == 'Done'">Certificate was sent - done.</span>

            </div>
          </div>
        </div>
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
        <div class="separator my-10"></div>

        

        <div class="alert alert-dismissible bg-light-primary border border-primary border-dashed d-flex flex-column flex-sm-row w-100 p-5 mt-10">
            <span class="svg-icon svg-icon-2hx svg-icon-primary me-4 mb-5 mb-sm-0">
                <inline-svg src="media/icons/duotune/general/gen048.svg" />
            </span>
            <div class="d-flex flex-column pe-0 pe-sm-10">
                <h5 class="mb-1">IMPORTANT NOTICE</h5>
                <span>
                    Rhome does not provide legal or tax advice. The recommendations stated here are based on an assessment by our legal partners and may require further investigation depending on the personal circumstances.
                </span>
            </div>
            <button type="button" class="position-absolute position-sm-relative m-2 m-sm-0 top-0 end-0 btn btn-icon ms-sm-auto" data-bs-dismiss="alert">
                <i class="bi bi-x fs-1 text-primary"></i>
            </button>
        </div>
 </div>

         </div>

      

     

        

        <div class="w-lg-500px"></div>
        <!-- w-large -->
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";
import { useRouter } from "vue-router";
import useUserService from "@/r_services/RService.js";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import { Timeline } from "vis-timeline/standalone";
import Ampel from "@/Ampel.vue";
import * as d3 from "d3";
import * as bootstrap from "bootstrap";
// import $ from 'jquery';

export default defineComponent({
  name: "create_trip",
  data() {
    return {
      verdict: "",
      a1status: "",
      infos: [],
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
      table_infos: [],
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
    var kt_container2 = document.getElementById("kt_docs_vistimeline_basic");
    if (kt_container2 != null) {
      kt_container2.innerHTML = "";
    }
    var map_container = document.getElementById("mapviz");
    if (map_container != null) {
      map_container.innerHTML = "";
    }

    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
      return new bootstrap.Popover(tooltipTriggerEl, {trigger: "focus"})
    });

    const svg = d3.select("#mapviz").attr("viewBox", `-225 -225 450 350`), width = +svg.attr("width"), height = +svg.attr("height");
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
      this.a1status = data["a1status"];
      this.is_eu = "No";
      if (data["is_eu"]) {
        this.is_eu = "Yes"
      }
      this.verdict = data["verdict"];
      this.infos = data["infos"];

      var that = this;
      // d3.json("https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson").then(function (loadData) {
      d3.json("https://gist.githubusercontent.com/instance01/f6e0f325cdd230b615054e60d8fb8fcd/raw/493e71c0a621ba710d38f880cb5b4b8b6094183d/worldgeo.json").then(function (loadData) {
        let topo = loadData; // eslint-disable-line
        console.log(topo);
        var marker_coords = [];
        const g = svg.append("g")
          .selectAll("path")
          .data(topo.features)
          .join("path")

          .attr("d", d3.geoPath()
            .projection(projection)
          )
          .attr("fill", function (d) {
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
              var x = projection([xsum / n, ysum / n])[0]; // eslint-disable-line
              var y = projection([xsum / n, ysum / n])[1] - 1; // eslint-disable-line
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

        var imgs = [];
        for (var idx in marker_coords) {
          var coord = marker_coords[idx];
          var x = coord[0];
          var y = coord[1];
          console.log(coord);
          const img = svg.append('svg:image')
            .attr('x', x-6)
            .attr('y', y-11)
            .attr('width', 12)
            .attr('height', 12)
            .attr("xlink:href", "/rhome_Logo_Pin_Verlauf.png")
          imgs.push(img);
        }

        svg.call(d3.zoom().on("zoom", function({transform}) {
          g.attr("transform", transform);
          imgs.forEach((img) => {img.attr("transform", transform)});
        }));
      });

      this.tableData1 = [data];
      this.table_infos.length = 0;
      this.table_infos.push.apply(this.table_infos, this.infos);

      this.table_internal_policy.length = 0;
      this.table_internal_policy.push.apply(this.table_internal_policy, [
        { "key": this.risks['3.2']["reason"] || "Nationality/citizenship bears no risk.", "value": this.risks['3.2']["type"] },
        { "key": this.risks['3.4']["reason"] || "Employee has no signatory rights.", "value": this.risks['3.4']["type"] },
        { "key": this.risks['3.5']["reason"] || "Employee has no leadership role.", "value": this.risks['3.5']["type"] },
        { "key": this.risks['3.6']["reason"] || "Employee has no sales role.", "value": this.risks['3.6']["type"] },
        { "key": this.risks['4.1']["reason"] || "Trip duration does not exceed treshold.", "value": this.risks['4.1']["type"] },
        { "key": this.risks['4.2.1']["reason"] || "Destination country is allowed.", "value": this.risks['4.2.1']["type"] },
        { "key": "Coming home span is sufficient.", "value": "UNKNOWN" },
      ]);

      this.table_compliance_risks.length = 0;
      this.table_compliance_risks.push.apply(this.table_compliance_risks, [
        { "key": this.risks['4.2']["reason"] || "The destination country is in the EU/in our database.", "value": this.risks['4.2']["type"] },
        { "key": this.risks['4.3']["reason"] || "There are no client meetings in the destination country.", "value": this.risks['4.3']["type"] },
        { "key": this.risks['4.4']["reason"] || "The main place of tasks stays in the country the company is in.", "value": this.risks['4.4']["type"] },
        { "key": this.risks['5.0']["reason"] ||"GDPR needs to be considered.", "value": this.risks['5.0']["type"] },
      ]);

      this.table_social_security.length = 0;
      this.table_social_security.push.apply(this.table_social_security, [
        { "key": this.risks['4.5']["reason"] || "No cross-border commute.", "value": this.risks['4.5']["type"] },
        { "key": this.risks['4.6']["reason"] || "Previous visits to destination country in last 12 months do not exceed threshold.", "value": this.risks['4.6']["type"] },
        { "key": this.risks['4.7']["reason"] || "Previous visits to other countries in the last 12 months do not exceed threshold.", "value": this.risks['4.7']["type"] },
        { "key": "Number of employees does not exceed 5% of the total workforce in the destination country.", "value": "UNKNOWN" },
        { "key": "Citizenship is not critical for a Visa application.", "value": "UNKNOWN" },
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
      var timeline = new Timeline(container, items, {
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
    requesta1() {
      this.a1status = "Request";

      var that = this;
      useUserService.updateA1Status({ "status": "Request", "id": this.id_ }).then((data) => {
        Swal.fire({
          text: "Successfully updated A1 status. We will be getting back to you shortly.",
          icon: "success",
          buttonsStyling: false,
          confirmButtonText: "Ok, got it!",
          customClass: {
            confirmButton: "btn fw-bold btn-light-primary",
          },
        }).then(function () {
          // that.router.push({ name: "dashboard_employer_list_requests" });
          // that.a1status = "Request";
        });
      });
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
#mapviz {
  padding-left: 20px;
}
</style>
