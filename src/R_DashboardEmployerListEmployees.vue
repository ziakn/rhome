<template>
  <div class="card">
    <router-link
      to="/invite_employee"
      class="btn btn-primary shadow mx-5 my-5"
      style="position: absolute; right: 5px"
    >
      Invite employee
    </router-link>

    <div class="card-body p-0">
      <div class="card-px text-center pt-20 mt-10">
        <!--begin::Header-->
        <div class="card-header border-0 pt-5">
          <h3 class="card-title align-items-start flex-column">
            <span class="card-label fw-bolder fs-3 mb-1">Employees</span>

            <span class="text-muted mt-1 fw-bold fs-7"
              >In total {{ tableData1.length }} employees</span
            >
          </h3>
          <div class="card-toolbar">
            <!--begin::Menu-->
            <button
              type="button"
              class="btn btn-sm btn-icon btn-color-primary btn-active-light-primary"
              data-kt-menu-trigger="click"
              data-kt-menu-placement="bottom-end"
              data-kt-menu-flip="top-end"
            >
              <span class="svg-icon svg-icon-2">
                <inline-svg src="media/icons/duotune/general/gen024.svg" />
              </span>
            </button>
            <Dropdown2
              @delete-selected-employee="deleteSelectedEmployee"
            ></Dropdown2>
            <!--end::Menu-->
          </div>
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
                  <th class="w-25px">
                    <div
                      class="form-check form-check-sm form-check-custom form-check-solid"
                    >
                      <input
                        class="form-check-input"
                        type="checkbox"
                        v-model="toggleSelectAll"
                        @change="checkAll"
                      />
                    </div>
                  </th>
                  <th class="min-w-150px">Name</th>
                  <th class="min-w-140px">Email</th>
                  <th class="min-w-120px">Nationality</th>
                  <th class="min-w-120px">Residency</th>
                  <th class="min-w-120px">Role</th>
                  <th class="min-w-100px text-end">Actions</th>
                </tr>
              </thead>
              <!--end::Table head-->

              <!--begin::Table body-->
              <tbody>
                <template v-for="(item, index) in this.tableData1" :key="index">
                  <tr>
                    <td>
                      <div
                        class="form-check form-check-sm form-check-custom form-check-solid"
                      >
                        <input
                          class="form-check-input widget-13-check"
                          type="checkbox"
                          :value="item.id"
                          v-model="checkedRows"
                        />
                      </div>
                    </td>

                    <td>
                      <router-link
                        :to="'/profile_employee/' + item.id"
                        class="text-dark fw-bolder text-hover-primary fs-6"
                      >
                        {{ item.name }}
                      </router-link>
                      <!--<a href="#" class="text-dark fw-bolder text-hover-primary fs-6" >{{ item.name }}</a >-->
                    </td>

                    <td>
                      {{ item.email }}
                      <!--<span class="text-muted fw-bold text-muted d-block fs-7" >Code: {{ item.country.code }}</span >-->
                    </td>

                    <td>
                      <!--{{ item.nationality }}-->
                      <span
                        v-for="tag in JSON.parse(item.nationality)"
                        :key="tag"
                        class="badge badge-primary badge-lg mx-1 my-1"
                        >{{ tag }}</span
                      >
                      <!--<span class="text-muted fw-bold text-muted d-block fs-7" >Code: {{ item.email }}</span >-->
                    </td>

                    <td>
                      {{ item.residency }}
                      <!--<span class="text-muted fw-bold text-muted d-block fs-7">{{ item.company.fields }}</span>-->
                    </td>

                    <td class="text-dark fw-bolder fs-6">
                      {{ item.role }}
                      <!--{{ item.total }}-->
                    </td>

                    <!--<td>
                  <span :class="`badge-light-${item.status.color}`" class="badge" >{{ item.status.label }}</span>
                </td>-->

                    <td class="text-end">
                      <!--<a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1" >
                    <span class="svg-icon svg-icon-3">
                      <inline-svg src="media/icons/duotune/general/gen019.svg" />
                    </span>
                  </a>-->
                      <!-- EDIT BUTTON -->
                      <router-link
                        :to="'/profile_employee/' + item.id"
                        class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
                      >
                        <span class="svg-icon svg-icon-3">
                          <inline-svg
                            src="media/icons/duotune/art/art005.svg"
                          />
                        </span>
                      </router-link>
                      <!-- DELETE BUTTON -->
                      <a
                        href="javascript:void(0)"
                        @click="deleteEmployee(item.id, item.name)"
                        class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
                      >
                        <span class="svg-icon svg-icon-3">
                          <inline-svg
                            src="media/icons/duotune/general/gen027.svg"
                          />
                        </span>
                      </a>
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

        <!--<Datatable :table-header="tableHeader" :table-data="tableData1" :rows-per-page="50" :enable-items-per-page-dropdown="false">
  <template v-slot:cell-key="{ row: kpi }">
    {{ kpi.key }}
  </template>
  <template v-slot:cell-value="{ row: kpi }">
      <div v-if="kpi.key == 'Allowed Countries' || kpi.key == 'Allowed Timezones'">
          <span v-for="tag in JSON.parse(kpi.value)" :key="tag" class="badge badge-primary badge-lg mx-1 my-1">{{ tag }}</span>
      </div>
      <div v-else>
        {{ kpi.value }}
      </div>
  </template>
</Datatable>-->
      </div>

      <div class="d-flex flex-column flex-row-fluid">
        <svg id="mapviz"></svg>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";
import Dropdown2 from "@/components/dropdown/Dropdown2.vue";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import useUserService from "@/r_services/RService.js";
import * as d3 from "d3";
// import Datatable from "@/components/kt-datatable/KTDatatable.vue";

export default defineComponent({
  name: "dashboard_employer",
  components: {
    // Datatable,
    Dropdown2
  },
  mounted() {
    useUserService.getAllEmployees().then((data) => {
      console.log(data);
      this.tableData1 = data;
    });

    const svg = d3.select("#mapviz").attr("viewBox", `-225 -225 450 450`), width = +svg.attr("width"), height = +svg.attr("height");
    const projection = d3.geoMercator().scale(70).center([0, 20]).translate([width / 2, height / 2]);

    useUserService.getAllRequests().then((data) => {
      console.log(data);
      var countries = [];
      data.forEach((item) => {
        countries.push(item["destination_country"]);
      });
      var company_country = "";
      if (countries.length > 0) {
        company_country = data[0]["company_details"]["country"];
        countries.push(company_country);
      }

      console.log(countries);

      var that = this;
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
              console.log(d.properties["name"], country);
              if (d.properties["name"] == country) {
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
                if (country == company_country) {
                  return "#50CD89";
                }
                return "#2378ae";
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
          console.log(coord);
          const img = svg.append('svg:image')
            .attr('x', x - 6)
            .attr('y', y - 11)
            .attr('width', 12)
            .attr('height', 12)
            .attr("xlink:href", "/rhome_Logo_Pin_Verlauf.png")
          imgs.push(img);
        }

        svg.call(d3.zoom().on("zoom", function ({ transform }) {
          g.attr("transform", transform);
          imgs.forEach((img) => { img.attr("transform", transform) });
        }));
      });
    });
  },
  data() {
    return {
      toggleSelectAll: false,
      checkedRows: [],
      tableData1: [
        {
          "id": "",
          "name": "-",
          "email": "-",
          "residency": "-",
          "nationality": "[]",
          "role": "-",
        }
      ],
    }
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Employee Overview", []);
    });

    return {
      getIllustrationsPath,
    };
  },
  methods: {
    checkAll() {
      if (this.toggleSelectAll) {
        for (var idx in this.tableData1) {
          if (!Object.values(this.checkedRows).includes(this.tableData1[idx]["id"])) {
            this.checkedRows.push(this.tableData1[idx]["id"])
          }
        }
        console.log(this.checkedRows)
      }
      else {
        this.checkedRows = []
      }
      // if (this.checkedRows.length === 6) {
      //   this.checkedRows = []
      // }
      // else { this.checkedRows = [0, 1, 2, 3, 4, 5] }
    },
    deleteEmployee(e_id, name) {

      var that = this;
      Swal.fire({
        title: 'Delete employee ' + name + ' ?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes!'
      }).then((result) => {
        if (result.isConfirmed) {
          let send = { 'id_list': [e_id] }
          useUserService.deleteEmployee(send).then((data) => {
            if ("error" in data) {
              Swal.fire({
                text: "Could not complete request: " + data["error"],
                icon: "error",
                buttonsStyling: false,
                confirmButtonText: "Ok.",
                customClass: {
                  confirmButton: "btn fw-bold btn-light-primary",
                },
              });
            } else {
              for (var idx in that.tableData1) {
                if (that.tableData1[idx]["id"] == e_id) {
                  that.tableData1.splice(idx, 1);
                }
              }
              Swal.fire(
                'Deleted!',
                'Employee ' + name + ' has been deleted.',
                'success'
              )
            }
          });
        }
      })
    },
    deleteSelectedEmployee() {
      var that = this;
      let id_list = Object.values(this.checkedRows)
      Swal.fire({
        title: 'Delete selected employees?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes!'
      }).then((result) => {
        if (result.isConfirmed) {
          let send = { 'id_list': id_list }
          useUserService.deleteEmployee(send).then((data) => {
            if ("error" in data) {
              Swal.fire({
                text: "Could not complete request: " + data["error"],
                icon: "error",
                buttonsStyling: false,
                confirmButtonText: "Ok.",
                customClass: {
                  confirmButton: "btn fw-bold btn-light-primary",
                },
              });
            } else {
              useUserService.getAllEmployees().then((data) => {
                // console.log(data);
                this.tableData1 = data;
              });
              this.toggleSelectAll = false;
              Swal.fire(
                'Deleted!',
                'Selected employees have been deleted.',
                'success'
              )
            }
          });
        }
      })
    }
  }
});
</script>
