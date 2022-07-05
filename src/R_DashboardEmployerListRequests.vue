<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">
        <RequestsTable :data="pendingData" :gettripdata="getTripData" :loading="loading" :titlei18n="'txt42'"/>
        <RequestsTable :data="consultationData" :gettripdata="getTripData" :loading="loading" :titlei18n="'txt44'"/>
        <RequestsTable :data="approvedData" :gettripdata="getTripData" :loading="loading" :titlei18n="'txt46'"/>
        <RequestsTable :data="rejectedData" :gettripdata="getTripData" :loading="loading" :titlei18n="'rejectedtrips'"/>
      </div>

      <div class="d-flex flex-column flex-row-fluid" style="align-items: flex-end">
        <div>
          <div class="mx-10 float-right form-check form-check-custom form-check-solid form-check-primary"
               style="display:inline-flex;float:right;">
            <!--            <input checked="checked" class="form-check-input" readonly type="radio"/>-->
            <div class="legend-map bg-primary"></div>
            <span class="px-2">{{ $t("txt47") }}</span>
          </div>
          <div class="mx-10 float-right form-check form-check-custom form-check-solid form-check-success"
               style="display:inline-flex;float:right;">
            <!--            <input checked="checked" class="form-check-input" readonly type="radio"/>-->
            <div class="legend-map bg-success"></div>
            <span class="px-2">{{ $t("txt48") }}</span>
          </div>
        </div>
      </div>
      <Map ref="map"/>
    </div>
  </div>
</template>

<script lang="js">
import {defineComponent, onMounted} from "vue";
import {setCurrentPageBreadcrumbs} from "@/core/helpers/breadcrumb";
import {getIllustrationsPath} from "@/core/helpers/assets";
// import Dropdown2 from "@/components/dropdown/Dropdown2.vue";
import useUserService from "@/r_services/RService.js";
import Map from "@/Map.vue";
import RequestsTable from "@/RequestsTable.vue";
// import Datatable from "@/components/kt-datatable/KTDatatable.vue";

// import BaseModal from '@/components/BaseModal.vue'

export default defineComponent({
  name: "dashboard_employer",
  components: {
    Map,
    RequestsTable,
    // Datatable,
    // Dropdown2
    // BaseModal
  },
  mounted() {
    var that = this;
    var myModalEl = document.getElementById('kt_modal_1');
    useUserService.getAllRequests().then((data) => {
      this.loading = false;
      this.tableData1 = data;

      data.forEach((item) => {
        that.countries.push(item["destination_country"]);
      });
      var company_country = "";
      if (that.countries.length > 0) {
        company_country = data[0]["company_details"]["country"];
        that.countries.push(company_country);
      }

      that.$refs.map.load(that.countries, company_country);
    });
  },
  methods: {},
  data() {
    return {
      countries: [],
      loading: true,
      checkedRows: [],
      tableData1: [],
      formDialog: false,
      currentTripRequest: {}
    }
  },
  computed: {
    consultationData() {
      let newArray = [];
      this.tableData1.filter((request) => {
        if (request.status === "Consultation") {
          newArray.push(request);
        }
      })
      return newArray;
    },
    pendingData() {
      let newArray = [];
      this.tableData1.filter((request) => {
        if (request.status === "Pending") {
          newArray.push(request);
        }
      })
      return newArray;
    },
    approvedData() {
      let newArray = [];
      this.tableData1.filter((request) => {
        if (request.status === "Approved") {
          newArray.push(request);
        }
      })
      return newArray;
    },
    rejectedData() {
      let newArray = [];
      this.tableData1.filter((request) => {
        if (request.status === "Reject") {
          newArray.push(request);
        }
      })
      return newArray;
    },
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("Requests Overview", []);
    });

    return {
      getIllustrationsPath,
    };
  },
});
</script>
<style scoped>
.legend-map {
  height: 22px;
  width: 22px;
  border-radius: 5px;
}
</style>
