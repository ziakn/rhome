<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">

<!--begin::Header-->
    <div class="card-header border-0 pt-5">
      <h3 class="card-title align-items-start flex-column">
        <span class="card-label fw-bolder fs-3 mb-1">Employees</span>

        <span class="text-muted mt-1 fw-bold fs-7">In total {{ tableData1.length }} employees</span>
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
        <Dropdown2></Dropdown2>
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
                <div class="form-check form-check-sm form-check-custom form-check-solid" >
                  <input class="form-check-input" type="checkbox" @change=" checkedRows = checkedRows.length === 6 ? [] : [0, 1, 2, 3, 4, 5] " />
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
                  <div class="form-check form-check-sm form-check-custom form-check-solid" >
                    <input class="form-check-input widget-13-check" type="checkbox" :value="index" v-model="checkedRows" />
                  </div>
                </td>

                <td>
                  <router-link :to="'/profile_employee/' + item.id" class="text-dark fw-bolder text-hover-primary fs-6">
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
                  <span v-for="tag in JSON.parse(item.nationality)" :key="tag" class="badge badge-primary badge-lg mx-1 my-1">{{ tag }}</span>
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
                  <a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1" >
                    <span class="svg-icon svg-icon-3">
                      <inline-svg src="media/icons/duotune/general/gen019.svg" />
                    </span>
                  </a>

                  <a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1" >
                    <span class="svg-icon svg-icon-3">
                      <inline-svg src="media/icons/duotune/art/art005.svg" />
                    </span>
                  </a>

                  <a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm" >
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

      <div class="text-center px-5">
        <img src="/media/illustrations/dozzy-1/10.png" alt="" class="mw-100 mh-300px" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";
import Dropdown2 from "@/components/dropdown/Dropdown2.vue";
import useUserService from "@/r_services/RService.js";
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
  },
  data() {
    return {
      checkedRows: [],
      // tableHeader: [
      //   {
      //     name: "",
      //     key: "key",
      //     sortable: false,
      //   },
      //   {
      //     name: "",
      //     key: "value",
      //     sortable: false,
      //   },
      // ],
      tableData1: [
        {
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
});
</script>
