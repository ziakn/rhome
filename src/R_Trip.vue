<template>
  <div class="card">
    <router-link :to="'/edit_trip/' + this.id_" class="btn btn-icon btn-primary shadow mx-5 my-5" style="position: absolute;right:5px">
      <span class="svg-icon svg-icon-1">
        <inline-svg src="media/icons/duotune/art/art005.svg" />
      </span>
    </router-link>

    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        <div class="d-flex flex-row px-8">
            <div class="d-flex flex-column w-450px">
                <h3>Trip information</h3>
                <p><b>Destination</b>: {{ this.destination_region }}, {{ this.destination_country }} from {{ this.start_date }} to {{ this.end_date}}.</p>
                <p><b>Amount of days</b>: {{ this.diffDays }}</p>

                <div id="kt_docs_vistimeline_basic"></div>

            </div>

            <div class="d-flex flex-column flex-row-fluid">
                <svg id="mapviz"></svg><!-- width="500" height="400"></svg>-->
            </div>
        </div>

        <div class="separator my-10"></div>

        <div class="w-lg-500px">
        </div> <!-- w-large -->

        <div class="card text-left" :class="widgetClasses" style="max-width: 700px; margin: 0px auto;">

          <div class="card-header border-0 flex-column">
            <h3 class="fw-bolder text-dark">Status: {{ status_ }}</h3>
            <p v-if="status_ == 'Pending' ||status_ == 'Consultation'">The employer is notified.</p>
            <p v-else>Awesome - it looks like your trip is approved!</p>
          </div>
        </div>

        <div class="separator my-10"></div>

        <R_Checklist :tripid="id_" />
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
import * as d3 from "d3";
import R_Checklist from "@/R_Checklist.vue";
// import $ from 'jquery';

export default defineComponent({
  name: "create_trip",
  components: {R_Checklist},
  data() {
    return {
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
    }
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
    var map_container = document.getElementById("mapviz");
    if (map_container != null) {
      map_container.innerHTML = "";
    }

    const svg = d3.select("#mapviz").attr("viewBox", `-225 -225 450 350`), width = +svg.attr("width"), height = +svg.attr("height");
    const projection = d3.geoMercator().scale(70).center([0,20]).translate([width / 2, height / 2]);

    useUserService.getTrip(this.id_).then((data) => {
      console.log(data);
      this.company_country = data["company_country"];
      this.destination_country = data["destination_country"];
      this.destination_region = data["destination_region"];
      this.selectClientMeetings = data["client_meetings"];
      this.selectPlaceTasksPerformance = data["place_tasks_performance"];
      this.selectCrossBorderCommute = data["cross_border_commute"];
      this.selectDestinationBefore = data["destination_before"];
      this.selectOtherCountry = data["other_country"];
      this.status_ = data["status"];

      var that = this;
      // d3.json("https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson").then(function(loadData) {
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
                if (d.geometry.type == "Polygon"){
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
      useUserService.updateRequestStatus({"status": status_, "id": this.id_}).then((data) => {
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
      setCurrentPageBreadcrumbs("Trip request", []);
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
.r_table .form-check{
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
