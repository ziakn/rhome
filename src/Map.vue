<template>
  <div class="d-flex flex-column flex-row-fluid border mx-10 my-10" style="border-style: dotted">
    <svg id="mapviz"></svg>
  </div>
</template>

<script lang="js">
import { defineComponent } from "vue";
import useUserService from "@/r_services/RService.js";
import * as d3 from "d3";

export default defineComponent({
  name: "map",
  components: {},
  methods: {
    load(countries, company_country) {
        const svg = d3.select("#mapviz").attr("viewBox", `-225 -225 450 450`), width = +svg.attr("width"), height = +svg.attr("height");
        const projection = d3.geoMercator().scale(70).center([0, 20]).translate([width / 2, height / 2]);

        // d3.json("https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson").then(function (loadData) {
        d3.json("https://gist.githubusercontent.com/instance01/f6e0f325cdd230b615054e60d8fb8fcd/raw/493e71c0a621ba710d38f880cb5b4b8b6094183d/worldgeo.json").then(function (loadData) {
          let topo = loadData; // eslint-disable-line
          var marker_coords = [];
          const g = svg.append("g")
            .selectAll("path")
            .data(topo.features)
            .join("path")
            .attr("d", d3.geoPath().projection(projection))
            .attr("fill", function (d) {
              for (var country of countries) {
                // console.log(d.properties["name"], country);
                if (d.properties["name"] == country) {
                  var xsum = 0;
                  var ysum = 0;
                  var n = 0;
                  var coords = [];
                  console.log(d);
                  if (d.geometry.type == "Polygon") {
                    coords = d.geometry.coordinates[0];
                  } else {
                    console.log("!!!!!!!!!!!!!!!!!!!!!", d.geometry.coordinates);
                    d.geometry.coordinates.sort(function(a, b) {
                      console.log(a, b, a[0].length - b[0].length);
                      return a[0].length - b[0].length;
                    });
                    // coords = d.geometry.coordinates[0][0];
                    console.log("FFFF!!", d.geometry.coordinates);
                    coords = d.geometry.coordinates.pop()[0];
                    if (country == "United States") {
                      coords = d.geometry.coordinates.pop()[0];
                    }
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
                  console.log(country, x, y)
                  console.log(coords);
                  // console.log(x);
                  // console.log(y);
                  if (country == company_country) {
                    // return "#50CD89";
                    return "#50CD89";
                  }
                  // return "#2378ae";
                  return "#009EF7";
                }
              }
              return "#eef1fc";
            })
            .attr('stroke', '#2378ae')
            .attr('stroke-width', '0.1');

          var imgs = [];
          for (var idx in marker_coords) {
            var coord = marker_coords[idx];
            var x = coord[0];
            var y = coord[1];
            // console.log(coord);
            const img = svg.append('svg:image')
              .attr('x', x - 6)
              .attr('y', y - 11)
              .attr('width', 12)
              .attr('height', 12)
              .attr("xlink:href", "/rhome_Logo_Pin_Verlauf.png")
            imgs.push(img);
          }

          var zoom = d3.zoom();
          svg.call(zoom.on("zoom", function ({ transform }) {
            g.attr("transform", transform);
            imgs.forEach((img) => { img.attr("transform", transform) });
          }));

          svg.call(zoom.transform, d3.zoomIdentity.scale(1.2).translate(0, 50));
        });
    }
  },
  // mounted() {
  //   this.load();
  // },
  // watch: {
  //   countries: {
  //     handler(newVal, oldVal) {
  //       console.log("!!!!!!!!!!!!!!>>>", newVal, oldVal);

  //       // if (!newVal || newVal.length == 0) {
  //       //   return;
  //       // }

  //       // var map_container = document.getElementById("mapviz");
  //       // if (map_container != null) {
  //       //   map_container.innerHTML = "";
  //       // }
  //       try {
  //         this.load();
  //       } catch (error) {
  //         console.error(error);
  //       }
  //     },
  //     immediate: true,
  //   },
  // },
});
</script>
