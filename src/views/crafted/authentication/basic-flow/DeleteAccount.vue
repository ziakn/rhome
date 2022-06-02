<template>
   <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        <h2 class="fs-2x text-center fw-bolder mb-10">
          Delete Your Account Under GDPR Policy
        </h2>
        <!--begin::Accordion-->
        <div class="mx-12">
          <div class="accordion accordion-icon-toggle" style="text-align: center;" id="kt_accordion">
        <h3>{{userData.name}}</h3>
        <h3>{{userData.email}}</h3>
      
      <button  type="submit" style=" background: red;" class="btn btn-lg btn-primary fw-bolder me-4" @click="deleteAccount()">Delete Account</button>
          </div>
        </div>
        <!--end::Accordion-->
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
// import { useStore } from "vuex";
// import * as Yup from "yup";
// import { Actions } from "@/store/enums/StoreEnums";
// import Swal from "sweetalert2/dist/sweetalert2.min.js";
import useUserService from "@/r_services/RService.js";
import { useBroadcastChannel } from "@vueuse/core";


export default defineComponent({
//   name: "password-reset",
  components: {
    // Field,
    // Form,
    // ErrorMessage,
  },
    data() {
    return {
      userData: {},
    }
  },
   mounted() {
    useUserService.getUserData().then((data) => {
      this.userData = data;
    });
  },

  methods: {
     deleteAccount()
    {
      let {data} =useUserService.deleteAccount(this.userData.id);
      console.log(data);
    }
  },
  setup() {
    // const store = useStore();

    // const submitButton = ref<HTMLButtonElement | null>(null);

    //Create form validation object
    // const forgotPassword = Yup.object().shape({
    //   email: Yup.string().email().required().label("Email"),
    // });

    //Form submit function
    const deleteAccout = async (userData) => {
        console.log('delete account');
        console.log(userData);

     

    };

    return {
      deleteAccout,
    };
  },
});
</script>
