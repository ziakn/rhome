<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">
        <div v-if="uid == -1">
          <button type="button" class="btn btn-primary shadow" @click="edit_profile">
            Edit Profile
          </button>
        </div>
        <div style="display: inline-block; text-align: left">
          <Datatable
            :table-header="tableHeader"
            :table-data="tableData1"
            :rows-per-page="50"
            :enable-items-per-page-dropdown="false"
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
              <div v-else>
                {{ kpi.value }}
              </div>
            </template>
          </Datatable>
        </div>
      </div>

      <div class="text-center px-5">
        <img
          src="/media/illustrations/dozzy-1/10.png"
          alt=""
          class="mw-100 mh-300px"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";
import useUserService from "@/r_services/RService.js";
import Datatable from "@/components/kt-datatable/KTDatatable.vue";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "profile_employee",
  components: {
    Datatable,
  },
  data() {
    return {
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
      tableData1: [{ key: "-", value: "-" }],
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
      for (var i in data) {
        var key = i;
        var val = data[i];
        if (
          key != "password" &&
          key != "comments" &&
          key != "id" &&
          key != "ts"
        ) {
          that.tableData1.push({
            key: that.capitalize(key.replaceAll("_", " ")),
            value: val,
          });
        }
      }
      console.log(that.tableData1);

      setCurrentPageBreadcrumbs(data["name"], [
        "Employer",
        data["company"],
        "Employee",
      ]);
    });
  },
  methods: {
    capitalize(str) {
      return str.replace(/\b\w/g, function (l) {
        return l.toUpperCase();
      });
    },
    edit_profile() {
      this.router.push({ name: "edit_profile_employee" });
    },
  },
  setup() {
    return {
      getIllustrationsPath,
    };
  },
});
</script>
