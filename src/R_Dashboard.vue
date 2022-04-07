<template>

  <div v-if="this.isEmployer" class="row g-5 g-xl-8 mb-8">
    <div class="col-xl-4">
      <!--begin::Statistics Widget 5-->
      <router-link to="/list_employees" class="card hoverable bg-primary">
        <div class="card-body">
          <span :class="`svg-icon-white`" class="svg-icon svg-icon-3x mx-n1">
            <inline-svg src="/media/icons2/stockholm/General/User.svg" />
          </span>
          <div :class="`text-inverse-primary`" class="fw-bolder fs-2 mb-2 mt-5">
            {{ tableData1.length }}
          </div>
          <div :class="`text-inverse-primary`" class="fw-bold fs-7">
            Employees
          </div>
        </div>
      </router-link>
      <!--end::Statistics Widget 5-->
    </div>

    <div class="col-xl-4">
      <!--begin::Statistics Widget 5-->
      <router-link to="/list_requests" class="card hoverable bg-success">
        <div class="card-body">
          <span :class="`svg-icon-white`" class="svg-icon svg-icon-3x mx-n1">
            <inline-svg src="/media/icons2/stockholm/Map/Compass.svg" />
          </span>
          <div :class="`text-inverse-success`" class="fw-bolder fs-2 mb-2 mt-5">
            0
          </div>
          <div :class="`text-inverse-success`" class="fw-bold fs-7">
            Requests
          </div>
        </div>
      </router-link>
      <!--end::Statistics Widget 5-->
    </div>
  </div>

  <div v-if="this.isEmployer" class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">
        <h2 class="fs-2x fw-bolder mb-10">Welcome rhome!</h2>

        <p class="text-gray-400 fs-5 fw-bold mb-13">
          <span>You support remote work - we think this is awesome.</span>
        </p>
      </div>

      <div class="text-center px-5">
        <img src="/media/illustrations/dozzy-1/10.png" alt="" class="mw-100 mh-300px" />
      </div>
    </div>
  </div>

  <div v-if="!this.isEmployer" class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">
        <h2 class="fs-2x fw-bolder mb-10">Welcome rhome!</h2>

        <router-link to="/create_trip">
        <button v-if="!this.isEmployer" type="button" class="btn btn-primary er fs-6 px-8 py-4" >
          Create Trip
        </button>
        </router-link>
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
import useUserService from "@/r_services/RService.js";

export default defineComponent({
  name: "getting-started",
  data() {
    return {
      isEmployer: true,
      tableData1: [],
    }
  },
  mounted() {
    var that = this;
    useUserService.getUserData().then((data) => {
      that.isEmployer = data["type"] == "company";
    });
    useUserService.getAllEmployees().then((data) => {
      that.tableData1 = data;
    });
  },
  methods: {
    createTrip() {
      // this.router.push({ name: "create_trip" });
    }
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Dashboard", []);
    });

    return {
      getIllustrationsPath,
    };
  },
});
</script>
