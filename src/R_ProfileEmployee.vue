<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">
        <div class="profile-img symbol symbol-200px m-auto symbol-circle">
          <img alt="Logo" src="/media/avatars/blank.png"/>
          <div v-if="uid == -1">
            <button
                class="position-absolute top-100 start-100 translate-middle btn btn-active-light-primary btn-flush"
                data-bs-placement="right"
                data-bs-toggle="tooltip"
                title="Edit Profile"
                type="button"
                @click="edit_profile"
            >
              <i class="bi bi-pencil-square w-10px h-10px"></i>
            </button>
          </div>
        </div>
        <div class="user-name">
          <h1>
            {{ profile_data.name }}
          </h1>
        </div>
        <div class="email">
          <h5 class="text-muted">{{ profile_data.email }}</h5>
        </div>
        <div class="residency">
          <h5 class="text-muted">{{ profile_data.residency }}</h5>
        </div>
        <div class="mx-12" style="text-align: left">
          <div class="card mt-10 shadow-sm">
            <div class="card-header">
              <h1 class="card-title">{{$t("EmploymentDetails")}}:</h1>
            </div>
            <div class="card-body employee-table">
              <Datatable
                  :enable-items-per-page-dropdown="false"
                  :rows-per-page="50"
                  :table-data="tableData1"
                  :table-header="tableHeader"
                  class="mx-12"
              >
                <template v-slot:cell-key="{ row: kpi }">
                  {{ kpi.key }}
                </template>
                <template v-slot:cell-value="{ row: kpi }">
                  {{ kpi.value }}
                </template>
              </Datatable>
            </div>
          </div>
          <div class="card my-10 shadow-sm">
            <div class="card-header">
              <h1 class="card-title">{{$t("LocationDetails")}}:</h1>
            </div>
            <div class="card-body">
              <Datatable
                  :enable-items-per-page-dropdown="false"
                  :rows-per-page="50"
                  :table-data="tableData2"
                  :table-header="tableHeader"
                  class="mx-12"
              >
                <template v-slot:cell-key="{ row: kpi }">
                  {{ kpi.key }}
                </template>
                <template v-slot:cell-value="{ row: kpi }">
                  <div
                      v-if="
                      kpi.key == 'Nationality' ||
                      kpi.key == 'Countries Home Owner' ||
                      kpi.key == 'Countries Close Bonds'
                    "
                  >
                    <span
                        v-for="tag in JSON.parse(kpi.value)"
                        :key="tag"
                        class="badge badge-primary badge-lg mx-1 my-1"
                    >{{ tag }}</span
                    >
                  </div>
                </template>
              </Datatable>
            </div>
          </div>
          <div class="card mt-10 shadow-sm">
            <div class="card-header">
              <h1 class="card-title">{{$t("AboutMe")}}:</h1>
            </div>
            <div class="card-body">
              <p>{{ profile_data.comment }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import {defineComponent} from "vue";
import {setCurrentPageBreadcrumbs} from "@/core/helpers/breadcrumb";
import {getIllustrationsPath} from "@/core/helpers/assets";
import useUserService from "@/r_services/RService.js";
import Datatable from "@/components/kt-datatable/KTDatatable.vue";
import {useRouter} from "vue-router";

export default defineComponent({
  name: "profile_employee",
  components: {
    Datatable,
  },
  data() {
    return {
      profile_data: {},
      router: useRouter(),
      tableHeader: [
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
      tableData1: [],
      tableData2: [],
    };
  },
  created() {
    // this.router = useRouter();
  },
  props: {
    uid: {
      default: -1,
    },
  },
  mounted() {
    this.tableData1.length = 0;
    var that = this;
    useUserService.getEmployeeAccount(this.uid).then((data) => {
      console.log('table data, ', data)
      for (var i in data) {
        var key = i;
        var val = data[i];
        that.profile_data[key] = val;
        if (
            key == "leadership_role" ||
            key == "signatory_rights" ||
            key == "sales_role" ||
            key == "company" ||
            key == "role" ||
            key == "intelectual_property"
        ) {

          that.tableData1.push({
            key: that.capitalize(key.replaceAll("_", " ")),
            value: val,
          });
        }
        if (data && data.type == 'employee') {
          if (
              key == "nationality" ||
              key == "countries_close_bonds" ||
              key == "countries_home_owner"
          ) {

            that.tableData2.push({
              key: that.capitalize(key.replaceAll("_", " ")),
              value: val,
            });
          }
        } else if (key == "nationality") {
          that.tableData2.push({
            key: that.capitalize(key.replaceAll("_", " ")),
            value: val
          })
        }
      }
      console.log(that.tableData1);

      setCurrentPageBreadcrumbs(data["name"], [{title: "Employees", path: '/list_employees'}]);
    });
  },
  methods: {
    capitalize(str) {
      return str.replace(/\b\w/g, function (l) {
        return l.toUpperCase();
      });
    },
    edit_profile() {
      this.router.push({name: "edit_profile_employee"});
    },
  },
  setup() {
    return {
      getIllustrationsPath,
    };
  },
});
</script>
<style>
.btn i {
  font-size: 2rem !important;
}

.employee-table th {
  display: none !important;
}
</style>
