<template>

<div class="d-flex flex-column flex-row-fluid border mx-10 my-10 w-60 p-3" style="border-style: dotted">
  <!-- <div class="card-text mb-3 d-flex  justify-content-center flex-row-fluid border mx-10 my-10" style="border-style: dotted"> -->
    <!-- <div class="d-flex flex-collumn w-100 justify-content-center" style="border-style: dotted"> -->
        <svg id="mapviz" ></svg>
    </div>
    
  <!-- </div> -->
</template>

<script lang="js">
import { defineComponent } from "vue";
import useUserService from "@/r_services/RService.js";
import * as d3 from "d3";
import * as topojson from "topojson-client"

export default defineComponent({
  name: "map",
  props: {
    arrowsBetweenCountries: {
      type: Boolean,
      default: false
    },
    strokeWidth: {
      type: String,
      default: '0.3'
    },
    strokeColor: {
      type: String,
      default: '#e84144'//#009EF7
    },
    StrokeDash: {
      type: String,
      default: '1,1'
    },
  },
  components: {},
  methods: {
    load(countries, company_country) {
      var that = this;
      var map_container = document.getElementById("mapviz");
      if (map_container != null) {
        map_container.innerHTML = "";
      }
      // const width = 900;
      // const height = 300;


      //const svg = d3.select("#mapviz").attr("viewBox", `-225 -225 450 450`), width = +svg.attr("width"), height = 150;
      const svg = d3.select("#mapviz").attr("viewBox", `-225 -225 450 450`), width = +svg.attr("width"), height = +svg.attr("height");
      //const svg = d3.select("#mapviz").attr("viewBox", `-225 -225 450 450`).attr("width",width).attr("hight",hight);
      //const projection = d3.geoMercator().scale(70).center([0, 20]).translate([width / 2, height / 3]);
      const projection = d3.geoMercator().scale(70).center([0, 20]).translate([width / 2, height / 2]);

      // d3.json("https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson").then(function (loadData) {
      d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json").then(function (loadData) {
        let topo = topojson.feature(loadData, loadData.objects.countries); // eslint-disable-line
        var marker_coords = [];
        let companyIndex = null; // get company index from country array
        var company_coords = null;
        const g = svg.append("g")
          .selectAll("path")
          .data(topo.features)
          .join("path")
          .attr('class', 'country')
          .attr('id', d => d.id)
          .attr("d", d3.geoPath().projection(projection))
          .attr("fill", function (d) {
            for (var country of countries) {
              if (d.properties["name"] == country) {
                var xsum = 0;
                var ysum = 0;
                var n = 0;
                var coords = [];
                if (d.geometry.type == "Polygon") {
                  coords = d.geometry.coordinates[0];
                } else {
                  d.geometry.coordinates.sort(function(a, b) {
                    return a[0].length - b[0].length;
                  });
                  coords = d.geometry.coordinates.pop()[0];
                  if (country == "United States" || country == "United States of America") {
                    coords = d.geometry.coordinates.pop()[0];
                  }
                  if (country == "Antarctica") {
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
                if (country == "Antarctica") {
                  marker_coords.push(projection([60.242914,-70.970447])); // eslint-disable-line
                } else{
                  marker_coords.push([x, y]); // eslint-disable-line
                }
                if (country == company_country) {
                  company_coords = [x, y];
                  // set company index using marker_coords length
                  companyIndex = marker_coords.length;
                  // return "#50CD89";
                  return "#50CD89";
                }
                // return "#2378ae";
                return "#005a8f";
              }
            }
            return "#DAEAF1";
          })
          .attr('stroke', '#2378ae')
          .attr('stroke-width', '0.1');

        var imgs = [];
        for (var idx in marker_coords) {
          var coord = marker_coords[idx];
          var x = coord[0];
          var y = coord[1];
          let markerWidth = 8;
          let markerHeight= 8;

          if ((companyIndex - 1) == idx) {
              markerWidth = 14;
              markerHeight= 14;
          }
          const img = svg.append('svg:image')
            .attr('x', x - (markerWidth / 2))
            .attr('y', y - (markerHeight - 0.5))
            .attr('width', markerWidth)
            .attr('height', markerHeight)
            .attr("xlink:href", "/rhome_Logo_Pin_Verlauf.png")
          
          imgs.push(img);
        }

        if (that.arrowsBetweenCountries) {
          /* svg.append("defs").append("marker")
            .attr("id", "arrowhead")
            .attr("refX", 6)
            .attr("refY", 3)
            .attr("markerWidth", 6)
            .attr("markerHeight", 6)
            .attr("orient", "auto")
            .style('stroke', '#e84144')
            .style('fill', '#e84144')
            .append("path")
                .attr("d", "M 0 0 V 8 L 8 4 Z"); */

          var img_ = svg.selectAll("line").data(marker_coords)
            .enter()
            .append('svg:path')
            .attr('class', 'datamaps-arc')
            .style('stroke-linecap', 'round')
            .style('stroke', that.strokeColor)
            .style('fill', 'none')
            .style('stroke-width', that.strokeWidth)
            .style('stroke-dasharray', that.StrokeDash)              
            .attr('d', function(datum) {
              var originXY = marker_coords[1];
              var destXY = marker_coords[0];
              var midXY = [(originXY[0] + destXY[0]) / 2, (originXY[1] + destXY[1]) / 2];
              var sharpness = 0.2;
              return "M" + originXY[0] + ',' + originXY[1] + "S" + (midXY[0] + (50 * sharpness))
                    + "," + (midXY[1] - (75 * sharpness)) + "," + destXY[0] + "," + destXY[1];
            })
            // .attr("marker-end", "url(#arrowhead)");
          imgs.push(img_);
        } else if (company_coords !== null) {
          for (var midx in marker_coords) {
            var img = svg.selectAll("line").data(marker_coords)
              .enter()
              .append('svg:path')
              .attr('class', 'datamaps-arc')
              .style('stroke-linecap', 'round')
              .style('stroke', that.strokeColor)
              .style('fill', 'none')
              .style('stroke-width',  that.strokeWidth)
              .style('stroke-dasharray', that.StrokeDash)
              .attr('d', function(datum) {
                var originXY = marker_coords[midx];
                var destXY = company_coords;
                // originXY[1] -= 10;
                // destXY[1] -= 10;
                // console.log(originXY, destXY);
                var midXY = [ (originXY[0] + destXY[0]) / 2, (originXY[1] + destXY[1]) / 2];
                var sharpness = 0.2;
                return "M" + originXY[0] + ',' + originXY[1] + "S" + (midXY[0] + (50 * sharpness))
                    + "," + (midXY[1] - (75 * sharpness)) + "," + destXY[0] + "," + destXY[1];
              });
            imgs.push(img);
          }
        }
        
        var zoom = d3.zoom();
        zoom.scaleExtent([1, 4])// limit zoom level
        svg.call(zoom.on("zoom", function ({ transform }) {
          g.attr("transform", transform);
          imgs.forEach((img) => { img.attr("transform", transform) });
        }));

        svg.call(zoom.transform, d3.zoomIdentity.scale(1.1).translate(0, 50));

      });
    }
  },
});
</script>
