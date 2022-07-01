<template>
  <!--begin::Menu-->
  <div
      class="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg-light-primary fw-bold py-4 fs-6 w-275px"
      data-kt-menu="true"
  >
    <!--begin::Menu item-->
    <div class="menu-item px-3">
      <div class="menu-content d-flex align-items-center px-3">
        <!--begin::Avatar-->
        <div class="symbol symbol-50px me-5">
          <img alt="Logo" src="/media/avatars/blank.png"/>
        </div>
        <!--end::Avatar-->

        <!--begin::Username-->
        <div class="d-flex flex-column">
          <div class="fw-bolder d-flex align-items-center fs-5">
            {{ userData.name }}
            <span
                class="badge badge-light-success fw-bolder fs-8 px-2 py-1 ms-2"
            >Pro</span
            >
          </div>
          <a class="fw-bold text-muted text-hover-primary fs-7" href="#">
            {{ userData.email }}
          </a>
        </div>
        <!--end::Username-->
      </div>
    </div>
    <!--end::Menu item-->

    <!--begin::Menu separator-->
    <div class="separator my-2"></div>
    <!--end::Menu separator-->

    <!--begin::Menu item-->
    <div v-if="userData.type === 'company'" class="menu-item px-5">
      <router-link class="menu-link px-5" to="/profile_employer/-1">
        My Profile
      </router-link>
    </div>
    <div v-else-if="userData.type === 'self_employed'" class="menu-item px-5">
      <router-link class="menu-link px-5" to="/profile_self_employed/-1">
        My Profile
      </router-link>
    </div>
    <div v-else class="menu-item px-5">
      <router-link class="menu-link px-5" to="/profile_employee/-1">
        My Profile
      </router-link>
    </div>
    <!--end::Menu item-->

    <!--begin::Menu item-->
    <!--<div class="menu-item px-5">
      <router-link to="/pages/profile/overview" class="menu-link px-5">
        <span class="menu-text">My Projects</span>
        <span class="menu-badge">
          <span class="badge badge-light-danger badge-circle fw-bolder fs-7"
            >3</span
          >
        </span>
      </router-link>
    </div>-->
    <!--end::Menu item-->

    <!--begin::Menu item-->
    <div
        class="menu-item px-5"
        data-kt-menu-flip="center, top"
        data-kt-menu-placement="left-start"
        data-kt-menu-trigger="hover"
    >
      <!--<router-link to="/pages/profile/overview" class="menu-link px-5">
        <span class="menu-title">My Subscription</span>
        <span class="menu-arrow"></span>
      </router-link>-->

      <div class="menu-sub menu-sub-dropdown w-175px py-4">
        <div class="menu-item px-3">
          <router-link class="menu-link px-5" to="/pages/profile/overview">
            Referrals
          </router-link>
        </div>

        <div class="menu-item px-3">
          <router-link class="menu-link px-5" to="/pages/profile/overview">
            Billing
          </router-link>
        </div>

        <div class="menu-item px-3">
          <router-link class="menu-link px-5" to="/pages/profile/overview">
            Payments
          </router-link>
        </div>

        <!--begin::Menu item-->
        <!--<div class="menu-item px-3">
          <router-link
            to="/pages/profile/overview"
            class="menu-link d-flex flex-stack px-5"
          >
            Statements

            <i
              class="fas fa-exclamation-circle ms-2 fs-7"
              data-bs-toggle="tooltip"
              title="View your statements"
            ></i>
          </router-link>
        </div>-->
        <!--end::Menu item-->

        <!--begin::Menu separator-->
        <div class="separator my-2"></div>
        <!--end::Menu separator-->

        <!--begin::Menu item-->
        <div class="menu-item px-3">
          <div class="menu-content px-3">
            <label
                class="form-check form-switch form-check-custom form-check-solid"
            >
              <input
                  checked="checked"
                  class="form-check-input w-30px h-20px"
                  name="notifications"
                  type="checkbox"
                  value="1"
              />
              <span class="form-check-label text-muted fs-7">
                Notifications
              </span>
            </label>
          </div>
        </div>
        <!--end::Menu item-->
      </div>
      <!--end::Menu sub-->
    </div>
    <!--end::Menu item-->

    <!--begin::Menu item-->
    <div v-if="this.userData['type'] == 'company'" class="menu-item px-5 my-1">
      <router-link class="menu-link px-5" to="/invite_employee">
        Invite Employee
      </router-link>
    </div>
    <!--end::Menu item-->

    <!--begin::Menu separator-->
    <div class="separator my-2"></div>
    <!--end::Menu separator-->

    <!--begin::Menu item-->
    <div
        class="menu-item px-5"
        data-kt-menu-flip="center, top"
        data-kt-menu-placement="left-start"
        data-kt-menu-trigger="hover"
    >
      <!--<router-link to="/pages/profile/overview" class="menu-link px-5">
        <span class="menu-title position-relative">
          Language
          <span
            class="fs-8 rounded bg-light px-3 py-2 position-absolute translate-middle-y top-50 end-0"
          >
            {{ currentLangugeLocale.name }}
            <img
              class="w-15px h-15px rounded-1 ms-2"
              :src="currentLangugeLocale.flag"
              alt="metronic"
            />
          </span>
        </span>
      </router-link>-->

      <!--begin::Menu sub-->
      <div class="menu-sub menu-sub-dropdown w-175px py-4">
        <!--begin::Menu item-->
        <div class="menu-item px-3">
          <a
              :class="{ active: currentLanguage('en') }"
              class="menu-link d-flex px-5"
              href="#"
              @click="setLang('en')"
          >
            <span class="symbol symbol-20px me-4">
              <img
                  alt="metronic"
                  class="rounded-1"
                  src="media/flags/united-states.svg"
              />
            </span>
            English
          </a>
        </div>
        <!--end::Menu item-->

        <!--begin::Menu item-->
        <div class="menu-item px-3">
          <a
              :class="{ active: currentLanguage('es') }"
              class="menu-link d-flex px-5"
              href="#"
              @click="setLang('es')"
          >
            <span class="symbol symbol-20px me-4">
              <img
                  alt="metronic"
                  class="rounded-1"
                  src="media/flags/spain.svg"
              />
            </span>
            Spanish
          </a>
        </div>
        <!--end::Menu item-->

        <!--begin::Menu item-->
        <div class="menu-item px-3">
          <a
              :class="{ active: currentLanguage('de') }"
              class="menu-link d-flex px-5"
              href="#"
              @click="setLang('de')"
          >
            <span class="symbol symbol-20px me-4">
              <img
                  alt="metronic"
                  class="rounded-1"
                  src="media/flags/germany.svg"
              />
            </span>
            German
          </a>
        </div>
        <!--end::Menu item-->

        <!--begin::Menu item-->
        <div class="menu-item px-3">
          <a
              :class="{ active: currentLanguage('ja') }"
              class="menu-link d-flex px-5"
              href="#"
              @click="setLang('ja')"
          >
            <span class="symbol symbol-20px me-4">
              <img
                  alt="metronic"
                  class="rounded-1"
                  src="media/flags/japan.svg"
              />
            </span>
            Japanese
          </a>
        </div>
        <!--end::Menu item-->

        <!--begin::Menu item-->
        <div class="menu-item px-3">
          <a
              :class="{ active: currentLanguage('fr') }"
              class="menu-link d-flex px-5"
              href="#"
              @click="setLang('fr')"
          >
            <span class="symbol symbol-20px me-4">
              <img
                  alt="metronic"
                  class="rounded-1"
                  src="media/flags/france.svg"
              />
            </span>
            French
          </a>
        </div>
        <!--end::Menu item-->
      </div>
      <!--end::Menu sub-->
    </div>
    <!--end::Menu item-->

    <!--begin::Menu item-->
    <div class="menu-item px-5 my-1">
      <router-link class="menu-link px-5" to="/account_setting">
        Account Settings
      </router-link>
    </div>
    <!--end::Menu item-->

    <!--begin::Menu item-->
    <div class="menu-item px-5">
      <a class="menu-link px-5" @click="signOut()"> Sign Out </a>
    </div>
    <!--end::Menu item-->
  </div>
  <!--end::Menu-->
</template>

<script lang="ts">
import {defineComponent, computed} from "vue";
import {useI18n} from "vue-i18n/index";
import {useStore} from "vuex";
import {useRouter} from "vue-router";
import {Actions} from "@/store/enums/StoreEnums";
import useUserService from "@/r_services/RService.js";

export default defineComponent({
  name: "kt-user-menu",
  components: {},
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
  setup() {
    const router = useRouter();
    const i18n = useI18n();
    const store = useStore();

    i18n.locale.value = localStorage.getItem("lang")
        ? (localStorage.getItem("lang") as string)
        : "en";

    const countries = {
      en: {
        flag: "media/flags/united-states.svg",
        name: "English",
      },
      es: {
        flag: "media/flags/spain.svg",
        name: "Spanish",
      },
      de: {
        flag: "media/flags/germany.svg",
        name: "German",
      },
      ja: {
        flag: "media/flags/japan.svg",
        name: "Japanese",
      },
      fr: {
        flag: "media/flags/france.svg",
        name: "French",
      },
    };

    const signOut = () => {
      useUserService.logoutUser().then(() => router.push({name: "sign-in"}));
      // store
      //   .dispatch(Actions.LOGOUT)
      //   .then(() => router.push({ name: "sign-in" }));
    };

    const setLang = (lang) => {
      localStorage.setItem("lang", lang);
      i18n.locale.value = lang;
    };

    const currentLanguage = (lang) => {
      return i18n.locale.value === lang;
    };

    const currentLangugeLocale = computed(() => {
      return countries[i18n.locale.value];
    });

    return {
      signOut,
      setLang,
      currentLanguage,
      currentLangugeLocale,
      countries,
    };
  },
});
</script>
