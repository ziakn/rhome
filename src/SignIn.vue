<template>
  <!--begin::Wrapper-->
  <div class="w-lg-500px bg-white rounded shadow-sm p-10 p-lg-15 mx-auto">
    <!--begin::Form-->
    <Form
        id="kt_login_signin_form"
        :validation-schema="login"
        class="form w-100"
        @submit="onSubmitLogin"
    >
      <!--begin::Heading-->
      <div class="text-center mb-10">
        <!--begin::Title-->
        <h1 class="text-dark mb-3">Sign In to rhome</h1>
        <!--end::Title-->

      </div>
      <!--begin::Heading-->

      <!--begin::Input group-->
      <div class="fv-row mb-10">
        <!--begin::Label-->
        <label class="form-label fs-6 fw-bolder text-dark">Email</label>
        <!--end::Label-->

        <!--begin::Input-->
        <Field
            autocomplete="off"
            class="form-control form-control-lg form-control-solid"
            name="email"
            type="text"
        />
        <!--end::Input-->
        <div class="fv-plugins-message-container">
          <div class="fv-help-block">
            <ErrorMessage name="email"/>
          </div>
        </div>
      </div>
      <!--end::Input group-->

      <!--begin::Input group-->
      <div class="fv-row mb-10">
        <!--begin::Wrapper-->
        <div class="d-flex flex-stack mb-2">
          <!--begin::Label-->
          <label class="form-label fw-bolder text-dark fs-6 mb-0"
          >Password</label
          >
          <!--end::Label-->

          <!--begin::Link-->
          <router-link class="link-primary fs-6 fw-bolder" to="/password-reset">
            Forgot Password ?
          </router-link>
          <!--end::Link-->
        </div>
        <!--end::Wrapper-->

        <!--begin::Input-->
        <Field
            autocomplete="off"
            class="form-control form-control-lg form-control-solid"
            name="password"
            type="password"
        />
        <!--end::Input-->
        <div class="fv-plugins-message-container">
          <div class="fv-help-block">
            <ErrorMessage name="password"/>
          </div>
        </div>
      </div>
      <!--end::Input group-->

      <!--begin::Actions-->
      <div class="text-center">
        <!--begin::Submit button-->
        <button
            id="kt_sign_in_submit"
            ref="submitButton"
            class="btn btn-lg btn-primary w-100 mb-5"
            type="submit"
        >
          <span class="indicator-label"> Continue </span>

          <span class="indicator-progress">
            Please wait...
            <span
                class="spinner-border spinner-border-sm align-middle ms-2"
            ></span>
          </span>
        </button>
        <!--end::Submit button-->

        <!--begin::Link-->
        <div class="d-flex align-items-center mb-4 mt-4">
          <div class="border-bottom border-gray-300 mw-50 w-100"></div>
          <!--<span class="fw-bold text-gray-400 fs-7 mx-10">New here?</span>-->
          <div class="border-bottom border-gray-300 mw-50 w-100"></div>
        </div>

        <div class="text-gray-400 fw-bold fs-4">
          <router-link class="link-primary fw-bolder" to="/onboarding_employer">
            Create a
            <mark>Company</mark>
            Account
          </router-link>

          <div class="d-flex align-items-center mb-3 mt-3">
            <div class="mw-50 w-100"></div>
            <span class="fw-bold text-gray-400 fs-7 mx-2">OR</span>
            <div class="mw-50 w-100"></div>
          </div>

          <router-link class="link-primary fw-bolder" to="/onboarding_employee">
            Create an
            <mark>Employee</mark>
            Account
          </router-link>

          <div class="d-flex align-items-center mb-3 mt-3">
            <div class="mw-50 w-100"></div>
            <span class="fw-bold text-gray-400 fs-7 mx-2">OR</span>
            <div class="mw-50 w-100"></div>
          </div>

          <router-link class="link-primary fw-bolder" to="/onboarding_self_employed">
            Create a
            <mark>Self Employed</mark>
            Account
          </router-link>
        </div>
        <!--end::Link-->

      </div>
      <!--end::Actions-->
    </Form>
    <!--end::Form-->
  </div>
  <!--end::Wrapper-->
</template>

<script lang="ts">
import {defineComponent, ref} from "vue";
import {ErrorMessage, Field, Form} from "vee-validate";
import {Actions} from "@/store/enums/StoreEnums";
import {useStore} from "vuex";
import {useRouter} from "vue-router";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import * as Yup from "yup";
import useUserService from "@/r_services/RService.js";

export default defineComponent({
  name: "sign-in",
  components: {
    Field,
    Form,
    ErrorMessage,
  },
  setup() {
    const store = useStore();
    const router = useRouter();

    const submitButton = ref<HTMLButtonElement | null>(null);

    const login = Yup.object().shape({
      email: Yup.string().email().required().label("Email"),
      password: Yup.string().min(4).required().label("Password"),
    });

    const onSubmitLogin = async (values) => {
      store.dispatch(Actions.LOGOUT);

      if (submitButton.value) {
        // eslint-disable-next-line
        submitButton.value!.disabled = true;
        submitButton.value.setAttribute("data-kt-indicator", "on");
      }

      await useUserService.loginUser(values);

      if (useUserService.isAuthenticated()) {
        router.push({name: "dashboard"});
      } else {
        Swal.fire({
          text: useUserService.getError(),
          icon: "error",
          buttonsStyling: false,
          confirmButtonText: "Try again!",
          customClass: {
            confirmButton: "btn fw-bold btn-light-danger",
          },
        });
      }

      submitButton.value?.removeAttribute("data-kt-indicator");
      // eslint-disable-next-line
      submitButton.value!.disabled = false;
    };

    return {
      onSubmitLogin,
      login,
      submitButton,
    };
  },
});
</script>
