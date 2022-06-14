<template>
  <div class="card">
    <div class="card-body">
      <!--begin::Stepper-->
      <div class="stepper stepper-pills" id="kt_stepper_example_basic">
        <!--begin::Nav-->
        <div class="stepper-nav flex-left flex-wrap mb-10" style="display: none">
          <div class="stepper-item mx-2 my-4 current" data-kt-stepper-element="nav"></div>
          <div class="stepper-item mx-2 my-4" data-kt-stepper-element="nav"></div>
          <div class="stepper-item mx-2 my-4" data-kt-stepper-element="nav"></div>
          <div class="stepper-item mx-2 my-4" data-kt-stepper-element="nav"></div>
        </div>
        <!--end::Nav-->

        <!--begin::Form-->
        <form
          class="form w-lg-500px mx-auto"
          id="kt_stepper_example_basic_form"
        >
          <!--begin::Group-->
          <div class="mb-5">
            <!--begin::Step 1-->
            <div class="flex-column current" data-kt-stepper-element="content">
              <span class="d-inline-block position-relative mb-10">
                <span class="d-inline-block mb-1 fs-2 fw-bolder">
                  Where are you going?
                </span>
                <span class="d-inline-block position-absolute h-5px bottom-0 end-0 start-0 bg-primary translate rounded"></span>
              </span>

              <span class="d-inline-block position-relative mb-10">
                  We will help you plan the trip from 0 to 100.<br>
                  Have a specific destination in mind? If not.. try Fuerteventura, Spain!<br>
              </span>

              <div class="fv-row mb-10">
                <select
                  class="form-control form-select form-control-solid"
                  name="destination_country"
                  data-control="select2"
                  data-placeholder="Select country..."
                  id="countryselect"
                  v-model="destination_country"
                  @change="updateDestCountry"
                >
                  <option></option>
                </select>
              </div>

              <div class="fv-row mb-10">
                <input
                  type="text"
                  placeholder="Destination region or city"
                  class="form-control form-control-solid"
                  name="destination_region"
                  v-model="destination_region"
                  @keydown.enter="goNext"
                />
              </div>
            </div>
            <!--begin::Step 1-->

            <!--begin::Step 1-->
            <div class="flex-column" data-kt-stepper-element="content">
              <span class="d-inline-block position-relative mb-10">
                <span class="d-inline-block mb-1 fs-2 fw-bolder">
                  Is there a specific reason? (family, wife's origin, ..)
                </span>
                <span class="d-inline-block position-absolute h-5px bottom-0 end-0 start-0 bg-primary translate rounded"></span>
              </span>

              <div class="fv-row mb-10">
                <input
                  type="text"
                  placeholder="Leave blank if no specific reason"
                  class="form-control form-control-solid"
                  name="reason"
                  v-model="reason"
                  @keydown.enter="goNext"
                />
              </div>
            </div>
            <!--begin::Step 1-->

            <!--begin::Step 1-->
            <div class="flex-column" data-kt-stepper-element="content">
              <span class="d-inline-block position-relative mb-10">
                <span class="d-inline-block mb-1 fs-2 fw-bolder">
                  For how long are you planning to stay?
                </span>
                <span class="d-inline-block position-absolute h-5px bottom-0 end-0 start-0 bg-primary translate rounded"></span>
              </span>

              <div class="fv-row mb-10">
                <div class="fv-row mb-10">
                  <label class="form-label">Pick the start/end date of your travel</label><br>
                  <input class="form-control form-control-solid" placeholder="Pick date range" id="kt_daterangepicker_1"/>
                </div>
              </div>
            </div>
            <!--begin::Step 1-->

            <!--begin::Step 1-->
            <div class="flex-column" data-kt-stepper-element="content">
              <div class="fv-row mb-10 text-center">
                <p class="fs-3">
                  You are looking to go to <b>{{ destination_country }}, {{ destination_region }}</b> for <b>{{ diffDays }}</b> days.
                  <br>
                  <span v-if="reason">
                    As reason you mention: {{ reason }}
                  </span>
                </p>

                <div class="d-flex flex-column flex-row-fluid border-bottom">
                  <svg id="mapviz" style="max-width:400px; margin:0 auto;"></svg>
                </div>

                <span class="svg-icon svg-icon-4hx svg-icon-primary me-4 mb-5 mb-sm-0">
                    <inline-svg src="media/icons2/stockholm/Navigation/Check.svg" />
                </span>
                <p>
                  Sounds like an awesome plan!
                </p>
                <p>
                  The preliminary assessment leads us to the conclusion that further information is required.
                </p>
              </div>
            </div>
            <!--begin::Step 1-->

          </div>
          <!--end::Group-->

          <!--begin::Actions-->
          <div class="d-flex flex-stack">
            <!--begin::Wrapper-->
            <div class="me-2">
              <button
                type="button"
                class="btn btn-light btn-active-light-primary"
                data-kt-stepper-action="previous"
                @click="goBack"
              >
                Back
              </button>
            </div>
            <!--end::Wrapper-->

            <!--begin::Wrapper-->
            <div>
              <button
                type="button"
                class="btn btn-primary"
                data-kt-stepper-action="submit"
                @click="submit"
              >
                <span class="indicator-label"> Continue to signup </span>
                <span class="indicator-progress">
                  Please wait...
                  <span
                    class="spinner-border spinner-border-sm align-middle ms-2"
                  ></span>
                </span>
              </button>

              <button
                type="button"
                class="btn btn-primary"
                data-kt-stepper-action="next"
                @click="goNext"
              >
                Continue
              </button>
            </div>
            <!--end::Wrapper-->
          </div>
          <!--end::Actions-->
        </Form>
        <!--end::Form-->
      </div>
      <!--end::Stepper-->
    </div>
  </div>
</template>

<script lang="js">
/* global $ */
import { defaultStepperOptions, StepperComponent } from "@/assets/ts/components/_StepperComponent";
import { defineComponent } from "vue";
import useUserService from "@/r_services/RService.js";
import { useRouter } from "vue-router";
import * as d3 from "d3";
// import $ from 'jquery';
// import select2 from 'select2'

export default defineComponent({
  name: "onboarding_rhomer",
  data() {
    return {
      userService: null,
      destination_region: "",
      destination_country: "",
      startDate: null,
      endDate: null,
      diffDays: 0,
      reason: "",
      stepper: null,
      router: null,
    }
  },
  created() {
    this.userService = useUserService;
    this.router = useRouter();
  },
  mounted() {
    var that = this;

    useUserService.getCountries().then((data) => {
      var el = document.querySelector("#countryselect");
      for (var i in data) {
        var option = document.createElement("option");
        option.text = data[i];
        el.add(option);
      }
    });
    $('#countryselect').select2();
    $('#countryselect').on('select2:select', function (e) {
      var data = e.params.data;
      that.updateDestCountry();
      console.log(data);
    });

    /* eslint-disable */
    // @ts-expect-error
    $("#kt_daterangepicker_1").daterangepicker( // eslint-disable-line
      {
        opens: 'left',
        locale: {
          "format": "DD.MM.YYYY",
        }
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

    const svg = d3.select("#mapviz").attr("viewBox", `-225 -175 450 300`), width = +svg.attr("width"), height = +svg.attr("height");
    const projection = d3.geoMercator().scale(70).center([0,20]).translate([width / 2, height / 2]);

    var element = document.querySelector("#kt_stepper_example_basic");
    this.stepper = new StepperComponent(element, defaultStepperOptions);
    this.stepper.on("kt.stepper.next", function (stepper_) {
      // if (that.stepper.currentStepIndex == 2) {
      //   if (that.destination_country == "") {
      //     that.stepper.goPrev();
      //   }
      // }

      if (that.stepper.currentStepIndex == 4) {
        console.log(
          that.startDate,
          that.endDate,
          that.diffDays,
          that.destination_region,
          that.reason
        );
        useUserService.saveRhomer({
          "start_date": that.startDate,
          "end_date": that.endDate,
          "duration": that.diffDays,
          "destination_country": $("#select2-countryselect-container").text(),
          "destination_region": that.destination_region,
          "reason": that.reason,
        }).then((data) => {
          console.log(data);
        });


        // d3.json("https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson").then(function(loadData) {
        d3.json("https://gist.githubusercontent.com/instance01/f6e0f325cdd230b615054e60d8fb8fcd/raw/493e71c0a621ba710d38f880cb5b4b8b6094183d/worldgeo.json").then(function (loadData) {
          let topo = loadData; // eslint-disable-line
          console.log(topo);
          var marker_coords = [];
          svg.append("g")
            .selectAll("path")
            .data(topo.features)
            .join("path")
              .attr("d", d3.geoPath()
                .projection(projection)
              )
              .attr("fill", function (d) {
                if (d.properties["name"] == that.destination_country) {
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
        });
        // end d3
        console.log("d3 end");
      }
    });
    this.stepper.on("kt.stepper.previous", function (stepper_) {
      that.stepper.goPrev();
    });
  },
  methods: {
    submit() {
      let routeData = this.$router.resolve({name: 'onboarding_employee'});
      window.open(routeData.href, '_blank');
    },
    goNext() {
      this.stepper.goNext();
    },
    updateDestCountry() {
      this.destination_country = $("#select2-countryselect-container").text();
    },
    goBack() {
      //this.stepper.goPrev();
    },
    capitalize(str) {
      return str.replace(/\b\w/g, function(l){ return l.toUpperCase() });
    }
  },
});
</script>
