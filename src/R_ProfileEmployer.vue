<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">
        <div class="profile-img symbol symbol-200px m-auto symbol-circle mb-5">
          <img alt="Logo" src="/media/avatars/blank.png"/>
          <div v-if="uid == -1">
            <button
                type="button"
                class="position-absolute top-100 start-100 btn btn-link btn-color-gray-500 btn-active-color-primary me-5 mb-2 mt-2"
                @click="edit_profile"
                data-bs-toggle="tooltip"
                data-bs-placement="right"
                title="Edit Profile"
            >
            <!--<i class="bi bi-pencil-square w-10px h-10px"></i>-->
            <i class="fas fa-edit fs-3"></i>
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
          <h5 class="text-muted">{{ profile_data.country }}</h5>
        </div>
        <div class="mx-12" style="text-align: left">
          <div class="card mt-10 shadow-sm">
            <div class="card-header">
              <h1 class="card-title">{{$t("CompanyDetails")}}:</h1>
            </div>
            <div class="card-body">
              <Datatable
                  class="mx-12"
                  :table-header="tableHeader"
                  :table-data="tableData1"
                  :rows-per-page="50"
                  :enable-items-per-page-dropdown="false"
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
              <h1 class="card-title">{{$t("CompanyRules")}}:</h1>
            </div>
            <div class="card-body">
              <Datatable
                  class="mx-12"
                  :table-header="tableHeader"
                  :table-data="tableData2"
                  :rows-per-page="50"
                  :enable-items-per-page-dropdown="false"
              >
                <template v-slot:cell-key="{ row: kpi }">
                  {{ kpi.key }}
                </template>
                <template v-slot:cell-value="{ row: kpi }">
                  <div
                      v-if="
                      kpi.key == 'Allowed Timezones' ||
                      kpi.key == 'Disallowed Countries' ||
                      kpi.key == 'Legal Entity'
                    "
                  >
                    <span
                        v-for="tag in JSON.parse(kpi.value)"
                        :key="tag"
                        class="badge badge-primary badge-lg mx-1 my-1"
                    >{{ tag }}</span
                    >
                  </div>
                  <div v-else>
                    {{ kpi.value }}
                  </div>
                </template>
              </Datatable>
            </div>
          </div>
          <div class="card mt-10 shadow-sm">
            <div class="card-header">
              <h1 class="card-title">{{$t("txt104")}}:</h1>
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
  name: "profile_employer",
  components: {
    Datatable,
  },
  data() {
    return {
      router: useRouter(),
      profile_data: {},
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
  props: {
    uid: {
      default: -1,
    },
  },
  mounted() {
    this.tableData1.length = 0;
    var that = this;
    useUserService.getEmployerAccount(this.uid).then((data) => {
      for (var i in data) {
        var key = i;
        var val = data[i];
        that.profile_data[key] = val;
        if (
            key == "address" ||
            key == "industry" ||
            key == "employees" ||
            key == "country" ||
            key == "city" ||
            key == "iso_certified"
        ) {
          that.tableData1.push({
            key: that.capitalize(key.replaceAll("_", " ")),
            value: val,
          });
        }
        if (
            key == "allowed_days" ||
            key == "allowed_coming_home_span" ||
            key == "allowed_timezones" ||
            key == "disallowed_countries" ||
            key == "other_rules"||
            key == "legal_entity" 

        ) {
          that.tableData2.push({
            key: that.capitalize(key.replaceAll("_", " ")),
            value: val,
          });
        }
      }
      setCurrentPageBreadcrumbs(data["name"], ["Employer"]);
    });
  },
  methods: {
    capitalize(str) {
      return str.replace(/\b\w/g, function (l) {
        return l.toUpperCase();
      });
    },
    edit_profile() {
      this.router.push({name: "edit_profile_employer"});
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

th {
  display: none !important;
}
</style>
