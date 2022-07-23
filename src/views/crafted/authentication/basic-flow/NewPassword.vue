<template>
  <!--begin::Wrapper-->
  <div class="w-lg-500px bg-white rounded shadow-sm p-10 p-lg-15 mx-auto">
    <!--begin::Form-->
    <Form
        id="kt_new_password_reset_form"
        class="form w-100 fv-plugins-bootstrap5 fv-plugins-framework"
        @submit="onSubmitResetPassword"
    >
      <!--begin::Heading-->
      <div class="text-center mb-10">
        <!--begin::Title-->
        <h1 class="text-dark mb-3">Reset your password</h1>
        <!--end::Title-->

        <!--begin::Link-->
        <div class="text-gray-400 fw-bold fs-4">
          Choose a new password here, then log in to your account.
        </div>
        <!--end::Link-->
      </div>
      <!--begin::Heading-->

      <!--begin::Input group-->
      <div class="fv-row mb-10">
        <label class="form-label fw-bolder text-gray-900 fs-6">New Password</label>
        <Field
            v-model="dataList.newPassword"
            autocomplete="off"
            class="form-control form-control-solid"
            name="newPassword"
            placeholder=""
            type="password"
        />
      </div>

      <div class="fv-row mb-10">
        <label class="form-label fw-bolder text-gray-900 fs-6">Confirm Password</label>
        <Field
            v-model="dataList.verifyPassword"
            autocomplete="off"
            class="form-control form-control-solid"
            name="verifyPassword"
            placeholder=""
            type="password"
        />
        <span v-if="msg.passwordNotification" style="color: red;">{{ msg.passwordNotification }}</span>
      </div>
      <!--end::Input group-->

      <!--begin::Actions-->
      <div class="d-flex flex-wrap justify-content-center pb-lg-0">
        <button
            id="kt_new_password_submit"
            ref="submitButton"
            class="btn btn-lg btn-primary fw-bolder me-4"
            name="submitButton"
            type="submit"
        >
          <span class="indicator-label text-uppercase"> set password </span>
          <span class="indicator-progress">
            Please wait...
            <span
                class="spinner-border spinner-border-sm align-middle ms-2"
            ></span>
          </span>
        </button>

      </div>
      <div class="d-flex flex-wrap justify-content-center pb-lg-0 gap-10 mt-6">
        <router-link class="text-uppercase bold text-primary fw-bolder fs-6" to="/sign-in">go to LogIn</router-link>
      </div>

      <!--end::Actions-->
    </Form>
    <!--end::Form-->
  </div>
  <!--end::Wrapper-->
</template>

<script lang="ts">
import {defineComponent, ref, watchEffect} from "vue";
import {Field, Form} from "vee-validate";
import {useStore} from "vuex";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import {useRouter} from "vue-router";
import RService from "@/r_services/RService";
import {Actions} from "@/store/enums/StoreEnums";

export default defineComponent({
  name: "new-password",
  components: {
    Field,
    Form,
  },

  setup() {
    const dataList = ref({
      newPassword: '',
      verifyPassword: '',
    });
    const msg = ref({
      passwordNotification: '',
    });
    const store = useStore();
    const router = useRouter();
    const validatePassword = () => {
      if ((dataList.value.newPassword != dataList.value.verifyPassword)) {
        msg.value.passwordNotification = 'New Password and Verify Password Must be same.';
      } else {
        msg.value.passwordNotification = '';
      }
    }
    const submitButton = ref<HTMLButtonElement | null>(null);

    watchEffect(() => {
      validatePassword();
    })

    //Form submit function
    const onSubmitResetPassword = async (values) => {
      submitButton.value!.disabled = true;
      // Activate loading indicator
      submitButton.value?.setAttribute("data-kt-indicator", "on");

      //eslint-disable-next-line
      if ((dataList.value?.newPassword.length > 0 && dataList.value?.verifyPassword.length > 0) && (dataList.value.newPassword == dataList.value.verifyPassword)) {
        let guid = router.currentRoute.value.params.guid;

        await store.dispatch(Actions.RESET_PASSWORD, {...values, guid: guid})
        const error = store.getters.getErrors;
        if (error && error['0']) {
          Swal.fire({
            text: error['0'],
            icon: "error",
            buttonsStyling: false,
            confirmButtonText: "Try again!",
            customClass: {
              confirmButton: "btn fw-bold btn-light-danger",
            },
          });
        }else {
          Swal.fire({
            text: "Password reset successfully. Please login with new password.",
            icon: "success",
            buttonsStyling: false,
            confirmButtonText: "Ok, got it!",
            customClass: {
              confirmButton: "btn fw-bold btn-light-primary",
            },
          });
          setTimeout(() => {
            router.push('/sign-in');
          }, 3000);
        }
      }

      submitButton.value?.removeAttribute("data-kt-indicator");
      // eslint-disable-next-line
      submitButton.value!.disabled = false;
    };


    return {
      onSubmitResetPassword,
      submitButton,
      dataList,
      msg,
      validatePassword
    };
  },
});
</script>
