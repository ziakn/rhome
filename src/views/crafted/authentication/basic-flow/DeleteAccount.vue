<template>
   <div class="card card-custom">
  <ChangePassword></ChangePassword>

  <ChangeEmail></ChangeEmail>

  <!--begin::Header-->
  <div class="card-header py-3 ">
    <div class="card-title align-items-start flex-column card-header-top">
      <h3 class="card-label font-weight-bold  font-size-m text-dark">Delete Account</h3>
      <!-- <span class="text-muted font-weight-bold font-size-sm mt-1">Change your account password</span> -->
    </div>
    <!-- <div class="card-toolbar">
      <button type="reset" class="btn btn-success mr-2">Save Changes</button>
      <button type="reset" class="btn btn-secondary">Cancel</button>
    </div> -->
  </div>
  <!--end::Header-->
  <!--begin::Form-->
  <form class="form">
    <div class="card-body">
        <div class="form-group row text-field-padding">
          <div class="card">
            <div class="card-body p-0">
              <div class="card-px ">
                <h2 class="fs-2x text-center fw-bolder ">
                  Delete Your Account (GDPR)
                </h2>
                <!--begin::Accordion-->
                <div class="mx-12">
                  <div class="accordion accordion-icon-toggle" style="text-align: center;" id="kt_accordion">
                    <h3>{{userData.name}}</h3>
                    <h3>{{userData.email}}</h3>
                    <button type="submit" class="btn btn-lg btn-danger fw-bolder me-4" @click="deleteAccount()">Delete</button>
                  </div>
                </div>
                <!--end::Accordion-->
              </div>
            </div>
          </div>
        </div>
    </div>
  </form>
  <!--end::Form-->

  </div>

</template>

<script lang="ts">
import { defineComponent } from "vue";
// import { useStore } from "vuex";
// import * as Yup from "yup";
// import { Actions } from "@/store/enums/StoreEnums";
// import Swal from "sweetalert2/dist/sweetalert2.min.js";
import useUserService from "@/r_services/RService.js";
import ChangePassword from "./ChangePassword.vue";
import ChangeEmail from "./ChangeEmail.vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";



export default defineComponent({
//   name: "password-reset",
  components: {
    // Field,
    // Form,
    // ErrorMessage,
    ChangePassword,
    ChangeEmail,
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
setCurrentPageBreadcrumbs("Setting", []);
    
  },
  methods: {
    deleteAccount() {
     useUserService.deleteAccount(this.userData.id);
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
