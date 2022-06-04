<template>
<h1 style="color:black;">{{title}}</h1>
<!-- <h2>{{allTrips}}</h2> -->
<Card title="Statistics" />
<Lists />
</template>

<script>
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";
import useUserService from "@/r_services/RService.js";
import Lists from "@/components/widgets/lists/Widget6.vue";
import Card from "@/components/cards/Card.vue";

import * as bootstrap from "bootstrap";
import Swal from "sweetalert2/dist/sweetalert2.min.js";

export default defineComponent({
  name: "getting-started",
  components:{
    Lists,
    Card
  },
  data() {
    return {
        title:"hey statistics page right here",
      allTrips:[],
      company_missing: false,
      invite_mail: "",
      modal: null,
    }
  },
  mounted() {
    // this.modal = new bootstrap.Modal(document.getElementById('kt_modal_1'));
    var that = this;
    useUserService.getAllTrips().then((data) => {
      console.log(data);
      that.allTrips = data.data;
      this.company_missing = data["company_details"] == null;
    });

    console.log(this.allTrips , "from all trips line 33");
  },
  methods: {
    send_invite() {
      this.modal.hide();
      useUserService.sendInvite({"email": this.invite_mail}).then((data) => {
        Swal.fire({
          text: "Successfully invited your employer!",
          icon: "success",
          buttonsStyling: false,
          confirmButtonText: "Ok, got it!",
          customClass: {
            confirmButton: "btn fw-bold btn-light-primary",
          },
        });
        this.company_missing = false;
      });
    },
    deleteTrip(id_) {
      var that = this;
      useUserService.deleteTrip(id_).then((data) => {
        for (var idx in that.tripsData1) {
          if (that.tripsData1[idx]["id"] == id_) {
            that.tripsData1.splice(idx, 1);
            break;
          }
        }
      });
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











































