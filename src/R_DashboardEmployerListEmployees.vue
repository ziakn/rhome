<template>
  <div class="card">
    <router-link to="/invite_employee" class="btn btn-primary shadow mx-5 my-5" style="position: absolute; right: 5px">
      {{ $t("Inviteemployee") }}
    </router-link>

    <div class="card-body p-0">
      <div class="card-px text-center pt-20 mt-10">
        <!--begin::Header-->
        <div class="card-header border-0 pt-5">
          <h3 class="card-title align-items-start flex-column">
            <span class="card-label fw-bolder fs-3 mb-1">{{ $t("Employees") }}</span>

            <span class="text-muted mt-1 fw-bold fs-7">{{ $t("InTotal") }} {{ tableData1.length }}
              {{ $t("employees") }}</span>
          </h3>
          <div class="card-toolbar">
            <!--begin::Menu-->
            <button type="button" class="btn btn-sm btn-icon btn-color-primary btn-active-light-primary"
              data-kt-menu-trigger="click" data-kt-menu-placement="bottom-end" data-kt-menu-flip="top-end">
              <span class="svg-icon svg-icon-2">
                <inline-svg src="media/icons/duotune/general/gen024.svg" />
              </span>
            </button>
            <Dropdown2 @delete-selected-employee="deleteSelectedEmployee"></Dropdown2>
            <!--end::Menu-->
          </div>
        </div>
        <!--end::Header-->

        <!--begin::Body-->
        <div class="card-body py-3">
          <!--begin::Table container-->
          <div class="table-responsive">
            <!--begin::Table-->
            <table class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3">
              <!--begin::Table head-->
              <thead>
                <tr class="fw-bolder text-muted">
                  <!--<th class="w-25px">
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
                  </th>-->
                  <th class="min-w-150px" style="text-align: left!important;">{{ $t("Name") }}</th>
                  <th class="min-w-140px">{{ $t("Email") }}</th>
                  <th class="min-w-120px">{{ $t("Nationality") }}</th>
                  <th class="min-w-120px">{{ $t("Residency") }}</th>
                  <th class="min-w-120px">{{ $t("PlaceOfEmployment") }}</th>
                  <th class="min-w-120px">{{ $t("Role") }}</th>
                  <th class="min-w-100px text-end">{{ $t("Actions") }}</th>
                </tr>
              </thead>
              <!--end::Table head-->

              <!--begin::Table body-->
              <tbody>
                <template v-for="(item, index) in this.tableData1" :key="index">
                  <tr>
                    <!--<td>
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
                    </td>-->

                    <td class="text-left" style="text-align: left!important;">
                      <router-link :to="'/profile_employee/' + item.id"
                        class="text-dark fw-bolder text-hover-primary fs-6">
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
                      <span v-for="tag in JSON.parse(item.nationality)" :key="tag"
                        class="badge badge-primary badge-lg mx-1 my-1">{{ tag }}</span>
                      <!--<span class="text-muted fw-bold text-muted d-block fs-7" >Code: {{ item.email }}</span >-->
                    </td>

                    <td>
                      {{ item.residency }}
                      <!--<span class="text-muted fw-bold text-muted d-block fs-7">{{ item.company.fields }}</span>-->
                    </td>

                    <td>
                      {{ company_country }}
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
                      <router-link :to="'/profile_employee/' + item.id"
                        class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1">
                        <span class="svg-icon svg-icon-3">
                          <inline-svg src="media/icons/duotune/art/art005.svg" />
                        </span>
                      </router-link>
                      <!-- DELETE BUTTON -->
                      <a href="javascript:void(0)" @click="deleteEmployee(item.id, item.name)"
                        class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm">
                        <span class="svg-icon svg-icon-3">
                          <inline-svg src="media/icons/duotune/general/gen027.svg" />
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

      <!-- <div class="mx-10 float-right form-check form-check-custom form-check-solid form-check-primary"
        style="display:inline-flex;float:right;">
        <input class="form-check-input" type="radio" checked="checked" readonly />
        <span class="px-2">{{ $t("ResidencyOfEmployee") }}</span>
      </div>

      <div class="d-flex justify-content-around">
        <Map ref="map" />
      </div> -->

      <!-- <div style="Display: flex ; Justify-content :space-around ;"><Map ref="map" class="w-50 p-3" /></div> -->
      <div class="container">
        <div class="row" style="float:right">
          <div class="mx-10 float-right form-check form-check-custom form-check-solid form-check-primary">
            <input class="form-check-input" type="radio" checked="checked" readonly />
            <span class="px-2">{{ $t("ResidencyOfEmployee") }}</span>
          </div>
        </div>
        <div class="row w-100 d-flex justify-content-center ">
          <div class="" style="display: block; width:75%;">
            <Map ref="map" />
          </div>
        </div>
      </div>






      <div class="d-flex flex-column flex-row-fluid">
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
import Map from "@/Map.vue";
// import Datatable from "@/components/kt-datatable/KTDatatable.vue";

export default defineComponent({
  name: "dashboard_employer",
  components: {
    Map,
    // Datatable,
    Dropdown2
  },
  mounted() {
    var that = this;

    useUserService.getUser().then((data) => {
      that.company_country = data["country"];
    });

    useUserService.getAllEmployees().then((data) => {
      console.log(data);
      this.tableData1 = data;
      data.forEach((employee) => {
        this.countries.push(employee["residency"]);
      });

      that.$refs.map.load(this.countries, "");
    });
  },
  data() {
    return {
      company_country: '',
      countries: [],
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
